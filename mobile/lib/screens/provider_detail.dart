import 'package:flutter/material.dart';

class ProviderDetailScreen extends StatelessWidget {
  final Map<String, dynamic> provider;
  const ProviderDetailScreen({super.key, required this.provider});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(provider['user']?['name']?.toString() ?? 'Provider')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text(provider['bio']?.toString() ?? 'No bio'),
          const SizedBox(height: 8),
          Text('Coverage: ${provider['coverageRadiusKm']} km'),
          const SizedBox(height: 8),
          Text('Rating: ${provider['avgRating']} (${provider['reviewCount']})'),
        ]),
      ),
    );
  }
}