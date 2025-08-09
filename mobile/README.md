# find(x) Mobile (Flutter)

This is the Flutter client for find(x), targeting Android and iOS.

## Prereqs
- Flutter 3.22+
- Xcode (for iOS), Android Studio (for Android)

## Setup
1. Create the Flutter project scaffolding (platform folders):
   - `cd mobile`
   - `flutter create .`
2. Install dependencies:
   - `flutter pub get`
3. Configure backend base URL in `lib/services/api_client.dart`.
4. Run the app:
   - Android: `flutter run -d android`
   - iOS: `flutter run -d ios`

## Project Structure
- `lib/main.dart`: App root with routing
- `lib/services/api_client.dart`: HTTP client for backend
- `lib/screens/`: UI screens (Auth, Home, Search, Provider, Bookings)

## Env
Use a device emulator with location enabled. Backend defaults to `http://localhost:3001`.