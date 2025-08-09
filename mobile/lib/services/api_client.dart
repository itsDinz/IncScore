import 'dart:convert';
import 'package:http/http.dart' as http;

class ApiClient {
  ApiClient._internal();
  static final ApiClient _instance = ApiClient._internal();
  factory ApiClient() => _instance;

  String _baseUrl = 'http://localhost:3001';
  String? _token;

  void updateToken(String? token) => _token = token;
  void updateBaseUrl(String baseUrl) => _baseUrl = baseUrl;

  Map<String, String> _headers() => {
        'Content-Type': 'application/json',
        if (_token != null) 'Authorization': 'Bearer $_token',
      };

  Future<dynamic> post(String path, Map<String, dynamic> body) async {
    final res = await http.post(Uri.parse('$_baseUrl$path'),
        headers: _headers(), body: jsonEncode(body));
    _ensureOk(res);
    return jsonDecode(res.body);
  }

  Future<dynamic> get(String path, [Map<String, dynamic>? query]) async {
    final uri = Uri.parse('$_baseUrl$path').replace(queryParameters: query);
    final res = await http.get(uri, headers: _headers());
    _ensureOk(res);
    return jsonDecode(res.body);
  }

  void _ensureOk(http.Response res) {
    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw Exception('HTTP ${res.statusCode}: ${res.body}');
    }
  }
}