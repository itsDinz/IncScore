import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'screens/login.dart';
import 'screens/home.dart';
import 'screens/search.dart';
import 'screens/provider_detail.dart';
import 'screens/bookings.dart';
import 'services/api_client.dart';

void main() {
  runApp(const FindXApp());
}

class FindXApp extends StatefulWidget {
  const FindXApp({super.key});

  @override
  State<FindXApp> createState() => _FindXAppState();
}

class _FindXAppState extends State<FindXApp> {
  String _initialRoute = '/login';

  @override
  void initState() {
    super.initState();
    _restore();
  }

  Future<void> _restore() async {
    final prefs = await SharedPreferences.getInstance();
    final token = prefs.getString('token');
    if (token != null) {
      ApiClient().updateToken(token);
      setState(() => _initialRoute = '/home');
    }
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'find(x)',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.indigo),
        useMaterial3: true,
      ),
      initialRoute: _initialRoute,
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