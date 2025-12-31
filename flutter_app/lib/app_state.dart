import 'package:flutter/foundation.dart';

class Donor {
  final String id;
  final String name;
  final String bloodType;
  final String contact;
  final String? lastDonationDate;

  Donor({
    required this.id,
    required this.name,
    required this.bloodType,
    required this.contact,
    this.lastDonationDate,
  });
}

class Property {
  final String id;
  final String title;
  final String description;
  final int price;
  final int sizeSqFt;
  final String location;
  final String imageUrl;
  String bookingStatus;

  Property({
    required this.id,
    required this.title,
    required this.description,
    required this.price,
    required this.sizeSqFt,
    required this.location,
    required this.imageUrl,
    required this.bookingStatus,
  });
}

class Message {
  final String id;
  final String text;
  final String sender;
  final DateTime timestamp;

  Message({
    required this.id,
    required this.text,
    required this.sender,
    required this.timestamp,
  });
}

class AppState with ChangeNotifier {
  String _activeSection = 'dashboard';
  bool _isChatbotOpen = false;
  List<String> _emergencyRequests = [];
  List<Donor> _donors = [];
  List<Property> _housingListings = [
    Property(
      id: 'prop1',
      title: '5-Floor Building Studio',
      description: 'A cozy studio apartment on the 3rd floor of a 5-story building near campus. Fully furnished.',
      price: 12000,
      sizeSqFt: 450,
      location: 'Mirpur - 2, House #22',
      imageUrl: 'https://images.unsplash.com/photo-1549514705-728b9fb6417d?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      bookingStatus: 'available',
    ),
    Property(
      id: 'prop2',
      title: '6-Floor Apartment (2-Bedroom)',
      description: 'Spacious 2-bedroom apartment on the 4th floor of a modern 6-story building. Ideal for sharing.',
      price: 28000,
      sizeSqFt: 800,
      location: 'Dhanmondi, Road #5',
      imageUrl: 'https://images.unsplash.com/photo-1594247065910-c081926ecba2?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      bookingStatus: 'available',
    ),
    Property(
      id: 'prop3',
      title: '10-Floor Loft Apartment',
      description: 'Modern 1-bedroom loft on the 7th floor of a 10-story building. High ceilings, walking distance to amenities.',
      price: 18000,
      sizeSqFt: 600,
      location: 'Uttara, Sector #7',
      imageUrl: 'https://images.unsplash.com/photo-1542152064-946dd0996843?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      bookingStatus: 'available',
    ),
    Property(
      id: 'prop4',
      title: '20-Floor High-Rise Flat (4 Beds)',
      description: 'Large 4-bedroom flat on the 15th floor of a premium 20-story residential tower with communal areas.',
      price: 35000,
      sizeSqFt: 1500,
      location: 'Gulshan 1',
      imageUrl: 'https://images.unsplash.com/photo-1574169208538-441619623d6a?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      bookingStatus: 'available',
    ),
  ];
  List<Message> _chatMessages = [];

  String get activeSection => _activeSection;
  bool get isChatbotOpen => _isChatbotOpen;
  List<String> get emergencyRequests => _emergencyRequests;
  List<Donor> get donors => _donors;
  List<Property> get housingListings => _housingListings;
  List<Message> get chatMessages => _chatMessages;

  void setActiveSection(String section) {
    _activeSection = section;
    notifyListeners();
  }

  void toggleChatbot() {
    _isChatbotOpen = !_isChatbotOpen;
    notifyListeners();
  }

  void addEmergencyRequest(String request) {
    _emergencyRequests.add(request);
    notifyListeners();
  }

  void addDonor(Donor donor) {
    _donors.add(donor);
    notifyListeners();
  }

  void bookHousingListing(String id) {
    final index = _housingListings.indexWhere((p) => p.id == id);
    if (index != -1) {
      _housingListings[index].bookingStatus = 'booked';
      notifyListeners();
    }
  }

  void cancelHousingBooking(String id) {
    final index = _housingListings.indexWhere((p) => p.id == id);
    if (index != -1) {
      _housingListings[index].bookingStatus = 'available';
      notifyListeners();
    }
  }

  void addChatMessage(Message message) {
    _chatMessages.add(message);
    notifyListeners();
  }

  void clearChatMessages() {
    _chatMessages.clear();
    notifyListeners();
  }
}