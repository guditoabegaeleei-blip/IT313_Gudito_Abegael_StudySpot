# StudySpot

A mobile application developed using React Native, Expo, and TypeScript for IT313 – Mobile Programming.

## Problem Summary

Finding a suitable study space can be challenging for students, especially when they need a quiet area, a place for group discussions, or an available space within a specific time. Students may also have difficulty keeping track of their study space reservations.

**StudySpot** is a mobile application designed to help students explore available study spaces, check occupancy information, search and filter spaces, and manage their reservations in one application.

The application allows students to view study space details, select available booking slots, create reservations, view their bookings, and cancel reservations when needed.

## Features

- Student login using full name and section
- Explore study spaces grouped by building
- Search study spaces by name, building, or floor
- Filter spaces by All, Quiet, Group, Open Now, and Favorites
- View study space details, amenities, and occupancy
- Add or remove study spaces from Favorites
- Best Match recommendation feature
- Book a study space by selecting a date, time slot, group size, and purpose
- View and cancel reservations
- Profile information and booking statistics
- Booking reminders toggle

## Navigator Structure

The application uses React Navigation with a conditional Root Stack Navigator and a Bottom Tab Navigator.

### Root Stack Navigator

The Root Stack Navigator manages the main application flow.

| Screen | Description |
|---|---|
| Login | Displays the login screen when the user is signed out |
| Main | Contains the Bottom Tab Navigator |
| SpaceDetails | Displays the selected study space information |
| Booking | Displays the booking form as a modal screen |

The Login screen is displayed when no user is signed in. Once the user logs in, the Main screen and other application screens become available.

### Bottom Tab Navigator

The Bottom Tab Navigator is displayed inside the Main screen.

| Tab | Screen | Description |
|---|---|---|
| Explore | ExploreScreen | Displays and filters available study spaces |
| Bookings | BookingsScreen | Displays the user's reservations |
| Profile | ProfileScreen | Displays user information and settings |

## Route Parameters

The application uses TypeScript to define and validate navigation route parameters through `RootStackParamList` and `TabParamList`.

The following stack routes are defined:

| Route | Parameters |
|---|---|
| Login | `undefined` |
| Main | `undefined` |
| SpaceDetails | `{ spaceId: string }` |
| Booking | `{ spaceId: string }` |

The `SpaceDetails` and `Booking` screens receive a `spaceId` parameter to identify which study space the user selected.

The Bottom Tab Navigator routes are:

- Explore – `undefined`
- Bookings – `undefined`
- Profile – `undefined`

## Best Match – Innovation Feature

StudySpot includes a **Best Match** recommendation feature on the Explore screen.

The recommendation follows this rule:

**Recommend the Quiet study space with the lowest occupancy among the spaces that still have an available booking slot.**

The application checks the available study spaces, considers their occupancy, and selects the qualifying space with the lowest occupancy.

The Best Match banner is interactive. When tapped, it opens the details of the recommended study space.

The recommendation also responds to the current search and filter selections and the available space data. If there is no qualifying space, the application displays a no-match message.

## Own Enhancement – Favorites Only Filter

As an additional enhancement, I added a **Favorites Only** filter to the Explore screen.

This feature allows users to display only the study spaces they have marked as favorites. It helps users quickly find the spaces they prefer without searching through the entire list.

Users can add or remove a space from their favorites through the space cards and Space Details screen.

## Technologies Used

- React Native
- Expo
- TypeScript
- React Navigation 7
- React Native Safe Area Context
- React Native Screens
- Expo Vector Icons
- React Hooks (`useState`, `useEffect`, `useMemo`, and `useCallback`)

## Installation and Running the Application

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Expo Go on your mobile device, or an Android emulator
- Visual Studio Code (or another code editor)

### Steps

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Navigate to the project folder:

   ```bash
   cd IT313_Gudito_Abegael_StudySpot
   ```

3. Install the project dependencies:

   ```bash
   npm install
   ```

4. Start the Expo development server:

   ```bash
   npx expo start
   ```

5. Scan the QR code using Expo Go or run the application using an emulator.

## Application Screenshots

The following screenshots show the main screens and features of StudySpot.

### 1. Login Screen

![StudySpot Login Screen](screenshots/login-screen.jpg)

### 2. Explore Screen

![StudySpot Explore Screen](screenshots/explore-screen.jpg)

### 3. Space Details Screen

![StudySpot Space Details Screen](screenshots/space-details-screen.jpg)

### 4. Booking Screen

![StudySpot Booking Screen](screenshots/screenbooking.jpg)

### 5. Bookings Screen

![StudySpot Bookings Screen](screenshots/screenbookings.jpg)

### 6. Profile Screen

![StudySpot Profile Screen](screenshots/profile-screen.jpg)

## Project Information

**Project Name:** StudySpot  
**Course:** IT313 – Mobile Programming  
**Section:** IT3R2  
**Developer:** Abegael E. Gudito  
**Institution:** University of Science and Technology of Southern Philippines (USTP)

