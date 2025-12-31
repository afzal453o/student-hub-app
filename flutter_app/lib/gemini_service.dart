import 'package:google_generative_ai/google_generative_ai.dart';

const String apiKey = 'YOUR_API_KEY'; // Replace with actual API key

Future<String> getGeminiResponse(String message) async {
  final model = GenerativeModel(model: 'gemini-1.5-flash', apiKey: apiKey);
  final response = await model.generateContent([Content.text(message)]);
  return response.text ?? 'No response';
}