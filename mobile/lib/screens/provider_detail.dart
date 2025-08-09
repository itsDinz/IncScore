import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../services/api_client.dart';

class ProviderDetailScreen extends StatefulWidget {
  final Map<String, dynamic> provider;
  const ProviderDetailScreen({super.key, required this.provider});

  @override
  State<ProviderDetailScreen> createState() => _ProviderDetailScreenState();
}

class _ProviderDetailScreenState extends State<ProviderDetailScreen> {
  final _priceController = TextEditingController(text: '5000');
  final _durationController = TextEditingController(text: '60');
  final _whenController = TextEditingController(text: '');
  bool _loading = false;

  Future<void> _book() async {
    setState(() => _loading = true);
    try {
      final prefs = await SharedPreferences.getInstance();
      final consumerId = prefs.getString('userId');
      if (consumerId == null) throw Exception('Not logged in');
      // simplistic: pick the first service of provider if present
      final services = widget.provider['services'] as List<dynamic>?;
      final serviceId = services != null && services.isNotEmpty ? services[0]['id'] as String : widget.provider['id'] as String; // fallback

      final scheduledAt = _whenController.text.isEmpty ? null : _whenController.text;
      final res = await ApiClient().post('/bookings', {
        'consumerId': consumerId,
        'providerId': widget.provider['id'],
        'serviceId': serviceId,
        'scheduledAt': scheduledAt,
        'durationMin': int.tryParse(_durationController.text) ?? 60,
        'priceQuoteCents': int.tryParse(_priceController.text) ?? 0,
        'currency': 'USD',
      });
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Booking created')));
      Navigator.pop(context, res);
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('$e')));
    } finally {
      setState(() => _loading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final p = widget.provider;
    return Scaffold(
      appBar: AppBar(title: Text(p['user']?['name']?.toString() ?? 'Provider')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text(p['bio']?.toString() ?? 'No bio'),
          const SizedBox(height: 8),
          Text('Coverage: ${p['coverageRadiusKm']} km'),
          const SizedBox(height: 8),
          Text('Rating: ${p['avgRating']} (${p['reviewCount']})'),
          const Divider(height: 32),
          TextField(controller: _priceController, keyboardType: TextInputType.number, decoration: const InputDecoration(labelText: 'Price (cents)')),
          TextField(controller: _durationController, keyboardType: TextInputType.number, decoration: const InputDecoration(labelText: 'Duration (min)')),
          TextField(controller: _whenController, decoration: const InputDecoration(labelText: 'Scheduled At (ISO8601, optional)')),
          const SizedBox(height: 12),
          FilledButton(onPressed: _loading ? null : _book, child: Text(_loading ? '...' : 'Book')),
        ]),
      ),
    );
  }
}