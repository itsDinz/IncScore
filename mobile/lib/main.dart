import 'package:flutter/material.dart';
import 'screens/login.dart';
import 'screens/home.dart';
import 'screens/search.dart';
import 'screens/provider_detail.dart';
import 'screens/bookings.dart';

void main() {
  runApp(const FindXApp());
}

class FindXApp extends StatelessWidget {
  const FindXApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'find(x)',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.indigo),
        useMaterial3: true,
      ),
      initialRoute: '/login',
      routes: {
        '/login': (context) => const LoginScreen(),
        '/home': (context) => const HomeScreen(),
        '/search': (context) => const SearchScreen(),
        '/bookings': (context) => const BookingsScreen(),
      },
      onGenerateRoute: (settings) {
        if (settings.name == '/provider') {
          final args = settings.arguments as Map<String, dynamic>;
          return MaterialPageRoute(
            builder: (_) => ProviderDetailScreen(provider: args['provider']),
          );
        }
        return null;
      },
    );
  }
}