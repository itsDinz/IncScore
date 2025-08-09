import 'package:flutter/material.dart';
import '../services/api_client.dart';

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final _emailController = TextEditingController();
  final _passController = TextEditingController();
  final _api = ApiClient();
  bool _isLoading = false;

  Future<void> _login() async {
    setState(() => _isLoading = true);
    try {
      final res = await _api.post('/auth/login', {
        'email': _emailController.text.trim(),
        'password': _passController.text,
      });
      _api.updateToken(res['token'] as String);
      if (!mounted) return;
      Navigator.pushReplacementNamed(context, '/home', arguments: {'api': _api});
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('$e')));
    } finally {
      setState(() => _isLoading = false);
    }
  }

  Future<void> _register() async {
    setState(() => _isLoading = true);
    try {
      final res = await _api.post('/auth/register', {
        'name': 'New User',
        'email': _emailController.text.trim(),
        'password': _passController.text,
      });
      _api.updateToken(res['token'] as String);
      if (!mounted) return;
      Navigator.pushReplacementNamed(context, '/home', arguments: {'api': _api});
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('$e')));
    } finally {
      setState(() => _isLoading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Login')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          children: [
            TextField(controller: _emailController, decoration: const InputDecoration(labelText: 'Email')),
            TextField(controller: _passController, obscureText: true, decoration: const InputDecoration(labelText: 'Password')),
            const SizedBox(height: 16),
            Row(children: [
              Expanded(
                child: FilledButton(
                  onPressed: _isLoading ? null : _login,
                  child: Text(_isLoading ? '...' : 'Login'),
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: OutlinedButton(
                  onPressed: _isLoading ? null : _register,
                  child: const Text('Register'),
                ),
              ),
            ])
          ],
        ),
      ),
    );
  }
}