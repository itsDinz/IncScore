import 'package:flutter/material.dart';
import '../services/api_client.dart';

class SearchScreen extends StatefulWidget {
  const SearchScreen({super.key});

  @override
  State<SearchScreen> createState() => _SearchScreenState();
}

class _SearchScreenState extends State<SearchScreen> {
  final _latController = TextEditingController(text: '37.7749');
  final _lngController = TextEditingController(text: '-122.4194');
  List<dynamic> _providers = [];
  final _api = ApiClient();

  Future<void> _search() async {
    try {
      final res = await _api.get('/search', {
        'lat': _latController.text,
        'lng': _lngController.text,
        'radiusKm': '30',
      });
      setState(() => _providers = res as List<dynamic>);
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('$e')));
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Search')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(children: [
          Row(children: [
            Expanded(child: TextField(controller: _latController, decoration: const InputDecoration(labelText: 'Lat'))),
            const SizedBox(width: 8),
            Expanded(child: TextField(controller: _lngController, decoration: const InputDecoration(labelText: 'Lng'))),
            const SizedBox(width: 8),
            FilledButton(onPressed: _search, child: const Text('Go')),
          ]),
          const SizedBox(height: 12),
          Expanded(
            child: ListView.builder(
              itemCount: _providers.length,
              itemBuilder: (context, index) {
                final p = _providers[index] as Map<String, dynamic>;
                return ListTile(
                  title: Text(p['user']?['name']?.toString() ?? 'Provider'),
                  subtitle: Text('Radius: ${p['coverageRadiusKm']} km | Rating: ${p['avgRating']}'),
                  onTap: () => Navigator.pushNamed(context, '/provider', arguments: {'provider': p}),
                );
              },
            ),
          )
        ]),
      ),
    );
  }
}