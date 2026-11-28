
import React, { useCallback, useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  SectionList,
  StyleSheet,
  RefreshControl,
  useWindowDimensions,
  Platform,
} from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { COLORS } from "../theme/colors";
import { initialSpaces } from "../data/spaces";
import type { StudySpace, SpaceFilter } from "../types/studySpace";
import type { Booking } from "../types/booking";
import type { RootStackParamList } from "../types/navigation";

type ExploreScreenProps = {
  spaces?: StudySpace[];
  favorites: string[];
  bookings: Booking[];
  onToggleFavorite: (spaceId: string) => void;
  onOpenSpace?: (spaceId: string) => void;
};

type ExploreNavigation = NativeStackNavigationProp<
  RootStackParamList,
  "SpaceDetails"
>;

type SpaceSection = {
  title: string;
  data: StudySpace[][];
};

const filters: SpaceFilter[] = [
  "All",
  "Quiet",
  "Group",
  "Open now",
  "Favorites",
];

function getTodayLocalDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function hasOpenSlot(space: StudySpace, bookings: Booking[]) {
  const today = getTodayLocalDate();

  return space.slots.some((slot) => {
    const sampleBooked = space.bookedSlots.includes(slot);

    const userBooked = bookings.some(
      (booking) =>
        booking.spaceId === space.id &&
        booking.date === today &&
        booking.slot === slot
    );

    return !sampleBooked && !userBooked;
  });
}

function getOccupancyPercentage(space: StudySpace) {
  if (space.seats <= 0) return 0;

  return Math.min(
    100,
    Math.max(0, (space.occupied / space.seats) * 100)
  );
}

function getOccupancyColor(space: StudySpace) {
  const percentage = getOccupancyPercentage(space);

  if (percentage < 50) return COLORS.success;
  if (percentage <= 80) return COLORS.warning;

  return COLORS.danger;
}

function getOccupancyLabel(space: StudySpace) {
  const percentage = getOccupancyPercentage(space);

  if (percentage < 50) return "Quiet";
  if (percentage <= 80) return "Busy";

  return "Almost full";
}

export function ExploreScreen({
  spaces = initialSpaces,
  favorites,
  bookings,
  onToggleFavorite,
  onOpenSpace,
}: ExploreScreenProps) {
  const navigation = useNavigation<ExploreNavigation>();
  const { width } = useWindowDimensions();

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] =
    useState<SpaceFilter>("All");
  const [refreshing, setRefreshing] = useState(false);
  const [lastRefreshed, setLastRefreshed] = useState(new Date());

  const numColumns = width >= 600 ? 2 : 1;

  const refreshTime = useCallback(() => {
    setLastRefreshed(new Date());
  }, []);

  useFocusEffect(
    useCallback(() => {
      refreshTime();
    }, [refreshTime])
  );

  const filteredSpaces = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return spaces.filter((space) => {
      const matchesSearch =
        space.name.toLowerCase().includes(keyword) ||
        space.building.toLowerCase().includes(keyword) ||
        space.floor.toLowerCase().includes(keyword);

      const matchesFilter =
        activeFilter === "All" ||
        (activeFilter === "Quiet" && space.type === "Quiet") ||
        (activeFilter === "Group" && space.type === "Group") ||
        (activeFilter === "Open now" &&
          hasOpenSlot(space, bookings)) ||
        (activeFilter === "Favorites" &&
          favorites.includes(space.id));

      return matchesSearch && matchesFilter;
    });
  }, [spaces, search, activeFilter, favorites, bookings]);

  // Best Match: the Quiet space with the lowest occupancy
  // that still has an available slot today.
  const bestMatch = useMemo(() => {
    return [...filteredSpaces]
      .filter(
        (space) =>
          space.type === "Quiet" &&
          space.seats > 0 &&
          hasOpenSlot(space, bookings)
      )
      .sort(
        (a, b) =>
          getOccupancyPercentage(a) - getOccupancyPercentage(b)
      )[0];
  }, [filteredSpaces, bookings]);

  const sections = useMemo<SpaceSection[]>(() => {
    const buildings = [
      ...new Set(filteredSpaces.map((space) => space.building)),
    ];

    return buildings.map((building) => {
      const buildingSpaces = filteredSpaces.filter(
        (space) => space.building === building
      );

      const rows: StudySpace[][] = [];

      for (let i = 0; i < buildingSpaces.length; i += numColumns) {
        rows.push(buildingSpaces.slice(i, i + numColumns));
      }

      return {
        title: building,
        data: rows,
      };
    });
  }, [filteredSpaces, numColumns]);

  const openSpace = (spaceId: string) => {
    if (onOpenSpace) {
      onOpenSpace(spaceId);
    } else {
      navigation.navigate("SpaceDetails", { spaceId });
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    refreshTime();

    setTimeout(() => {
      setRefreshing(false);
    }, 700);
  };

  const renderSpaceCard = (space: StudySpace) => {
    const percentage = getOccupancyPercentage(space);
    const occupancyColor = getOccupancyColor(space);
    const isFavorite = favorites.includes(space.id);

    return (
      <Pressable
        key={space.id}
        style={({ pressed }) => [
          styles.card,
          pressed && styles.cardPressed,
        ]}
        onPress={() => openSpace(space.id)}
      >
        <View style={styles.cardHeader}>
          <View style={styles.cardTitleContainer}>
            <Text style={styles.spaceName}>{space.name}</Text>

            <Text style={styles.spaceLocation}>
              {space.floor} · {space.type} · {space.seats} seats
            </Text>
          </View>

          <Pressable
            onPress={() => onToggleFavorite(space.id)}
            hitSlop={10}
            style={styles.heartButton}
          >
            <Text
              style={[
                styles.heart,
                isFavorite && styles.favoriteHeart,
              ]}
            >
              {isFavorite ? "♥" : "♡"}
            </Text>
          </Pressable>
        </View>

        <View style={styles.occupancyTrack}>
          <View
            style={[
              styles.occupancyFill,
              {
                width: `${percentage}%`,
                backgroundColor: occupancyColor,
              },
            ]}
          />
        </View>

        <View style={styles.occupancyFooter}>
          <Text style={styles.occupancyText}>
            {space.occupied}/{space.seats} seats occupied
          </Text>

          <Text
            style={[
              styles.occupancyStatus,
              { color: occupancyColor },
            ]}
          >
            {Math.round(percentage)}% · {getOccupancyLabel(space)}
          </Text>
        </View>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Explore Spaces</Text>

        <Text style={styles.headerSubtitle}>
          Find a place that fits your study needs.
        </Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search spaces or buildings..."
          placeholderTextColor={COLORS.textMuted}
          style={styles.searchInput}
          clearButtonMode="while-editing"
        />

        <View style={styles.filterRow}>
          {filters.map((filter) => {
            const selected = activeFilter === filter;

            return (
              <Pressable
                key={filter}
                onPress={() => setActiveFilter(filter)}
                style={[
                  styles.filterChip,
                  selected && styles.activeFilterChip,
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    selected && styles.activeFilterText,
                  ]}
                >
                  {filter === "Favorites" ? "♥ Favorites" : filter}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <SectionList
        sections={sections}
        keyExtractor={(row) =>
          row.map((space) => space.id).join("-")
        }
        stickySectionHeadersEnabled={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={COLORS.maroonMuted}
            colors={[COLORS.maroon]}
          />
        }
        ListHeaderComponent={
          <View>
            <Pressable
              style={[
                styles.bestMatchBanner,
                !bestMatch && styles.bestMatchUnavailable,
              ]}
              onPress={() => {
                if (bestMatch) openSpace(bestMatch.id);
              }}
              disabled={!bestMatch}
            >
              <Text style={styles.bestMatchHeading}>
                ✦ BEST MATCH RIGHT NOW
              </Text>

              {bestMatch ? (
                <>
                  <Text style={styles.bestMatchName}>
                    {bestMatch.name}
                  </Text>

                  <Text style={styles.bestMatchDescription}>
                    {bestMatch.building} · {bestMatch.floor}
                  </Text>

                  <Text style={styles.bestMatchHint}>
                    {Math.round(
                      getOccupancyPercentage(bestMatch)
                    )}
                    % occupied · Tap to see details
                  </Text>
                </>
              ) : (
                <Text style={styles.bestMatchDescription}>
                  No suitable quiet space with an available slot
                  right now. Try changing your search or filter.
                </Text>
              )}
            </Pressable>

            <Text style={styles.resultsHeading}>
              AVAILABLE STUDY SPACES
            </Text>
          </View>
        }
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionTitle}>{section.title}</Text>
        )}
        renderItem={({ item: row }) => (
          <View style={styles.cardRow}>
            {renderSpaceCard(row[0])}

            {numColumns === 2 && row[1] ? (
              renderSpaceCard(row[1])
            ) : null}

            {numColumns === 2 && !row[1] ? (
              <View style={styles.gridCard} />
            ) : null}
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>⌕</Text>

            <Text style={styles.emptyTitle}>
              No spaces match your search.
            </Text>

            <Text style={styles.emptyDescription}>
              Try another keyword or select a different filter.
            </Text>
          </View>
        }
        ListFooterComponent={
          <Text style={styles.lastRefreshed}>
            Last refreshed: {lastRefreshed.toLocaleTimeString()}
          </Text>
        }
      />
    </View>
  );
}

const platformCardShadow = Platform.select({
  ios: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 5,
  },
  android: {
    elevation: 3,
  },
  default: {},
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.navy,
    paddingHorizontal: 20,
    paddingTop: 17,
    paddingBottom: 18,
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: 21,
    fontWeight: "bold",
  },
  headerSubtitle: {
    color: "#D8D5E8",
    fontSize: 12,
    marginTop: 5,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 8,
  },
  searchInput: {
    height: 43,
    borderRadius: 22,
    paddingHorizontal: 16,
    backgroundColor: COLORS.card,
    color: COLORS.text,
    fontSize: 13,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 7,
    marginTop: 12,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 18,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  activeFilterChip: {
    backgroundColor: COLORS.navy,
    borderColor: COLORS.navy,
  },
  filterText: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  activeFilterText: {
    color: COLORS.white,
    fontWeight: "bold",
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
    flexGrow: 1,
  },
  bestMatchBanner: {
    backgroundColor: "#3B2D20",
    borderColor: COLORS.warning,
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginTop: 7,
    marginBottom: 17,
  },
  bestMatchUnavailable: {
    backgroundColor: COLORS.card,
    borderColor: COLORS.cardBorder,
  },
  bestMatchHeading: {
    color: COLORS.warning,
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 7,
  },
  bestMatchName: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "bold",
  },
  bestMatchDescription: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 4,
  },
  bestMatchHint: {
    color: COLORS.warning,
    fontSize: 11,
    marginTop: 7,
  },
  resultsHeading: {
    color: COLORS.textMuted,
    fontSize: 10,
    fontWeight: "bold",
    letterSpacing: 1,
    marginBottom: 8,
  },
  sectionTitle: {
    color: COLORS.maroonMuted,
    fontSize: 12,
    fontWeight: "bold",
    marginTop: 12,
    marginBottom: 8,
  },
  cardRow: {
    flexDirection: "row",
    gap: 10,
    alignItems: "stretch",
  },
  card: {
    flex: 1,
    minWidth: 0,
    backgroundColor: COLORS.card,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    padding: 12,
    marginBottom: 10,
    ...platformCardShadow,
  },
  gridCard: {
    flex: 1,
    minWidth: 0,
  },
  cardPressed: {
    opacity: 0.8,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  cardTitleContainer: {
    flex: 1,
    minWidth: 0,
  },
  spaceName: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "bold",
  },
  spaceLocation: {
    color: COLORS.textSecondary,
    fontSize: 10,
    marginTop: 4,
  },
  heartButton: {
    paddingHorizontal: 5,
    paddingBottom: 5,
  },
  heart: {
    fontSize: 22,
    color: COLORS.textMuted,
  },
  favoriteHeart: {
    color: COLORS.maroonMuted,
  },
  occupancyTrack: {
    height: 7,
    borderRadius: 5,
    backgroundColor: COLORS.cardBorder,
    overflow: "hidden",
    marginTop: 14,
  },
  occupancyFill: {
    height: "100%",
    borderRadius: 5,
  },
  occupancyFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
    marginTop: 7,
    gap: 4,
  },
  occupancyText: {
    color: COLORS.textSecondary,
    fontSize: 9,
  },
  occupancyStatus: {
    fontSize: 9,
    fontWeight: "bold",
  },
  emptyContainer: {
    alignItems: "center",
    paddingVertical: 55,
    paddingHorizontal: 20,
  },
  emptyIcon: {
    fontSize: 36,
    color: COLORS.maroonMuted,
  },
  emptyTitle: {
    color: COLORS.text,
    fontWeight: "bold",
    fontSize: 14,
    marginTop: 12,
    textAlign: "center",
  },
  emptyDescription: {
    color: COLORS.textSecondary,
    fontSize: 11,
    textAlign: "center",
    marginTop: 6,
  },
  lastRefreshed: {
    color: COLORS.textMuted,
    fontSize: 10,
    textAlign: "center",
    paddingVertical: 16,
  },
});
