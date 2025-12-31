import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../app_state.dart';

class HousingAndRentals extends StatefulWidget {
  const HousingAndRentals({super.key});

  @override
  State<HousingAndRentals> createState() => _HousingAndRentalsState();
}

class _HousingAndRentalsState extends State<HousingAndRentals> {
  String _priceFilter = '';
  String _sizeFilter = '';

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context);

    final filteredListings = appState.housingListings.where((listing) {
      final matchesPrice = _priceFilter.isEmpty || listing.price <= int.tryParse(_priceFilter)!;
      final matchesSize = _sizeFilter.isEmpty || listing.sizeSqFt >= int.tryParse(_sizeFilter)!;
      return matchesPrice && matchesSize;
    }).toList();

    return Padding(
      padding: const EdgeInsets.all(16.0),
      child: Column(
        children: [
          const Text(
            'Housing & Rentals',
            style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 20),
          Card(
            elevation: 4,
            child: Padding(
              padding: const EdgeInsets.all(16.0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text(
                    'Property Listings',
                    style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
                  ),
                  const SizedBox(height: 16),
                  Row(
                    children: [
                      Expanded(
                        child: TextField(
                          decoration: const InputDecoration(
                            labelText: 'Max Price (e.g., 20000)',
                            border: OutlineInputBorder(),
                          ),
                          keyboardType: TextInputType.number,
                          onChanged: (value) => setState(() => _priceFilter = value),
                        ),
                      ),
                      const SizedBox(width: 16),
                      Expanded(
                        child: TextField(
                          decoration: const InputDecoration(
                            labelText: 'Min Size (sq. ft.)',
                            border: OutlineInputBorder(),
                          ),
                          keyboardType: TextInputType.number,
                          onChanged: (value) => setState(() => _sizeFilter = value),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 16),
                  filteredListings.isEmpty
                      ? const Text('No properties found matching your criteria.')
                      : GridView.builder(
                          shrinkWrap: true,
                          physics: const NeverScrollableScrollPhysics(),
                          gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                            crossAxisCount: 2,
                            crossAxisSpacing: 10,
                            mainAxisSpacing: 10,
                            childAspectRatio: 0.8,
                          ),
                          itemCount: filteredListings.length,
                          itemBuilder: (context, index) {
                            final listing = filteredListings[index];
                            return Card(
                              elevation: 4,
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Image.network(
                                    listing.imageUrl,
                                    height: 120,
                                    width: double.infinity,
                                    fit: BoxFit.cover,
                                  ),
                                  Padding(
                                    padding: const EdgeInsets.all(8.0),
                                    child: Column(
                                      crossAxisAlignment: CrossAxisAlignment.start,
                                      children: [
                                        Text(
                                          listing.title,
                                          style: const TextStyle(fontWeight: FontWeight.bold),
                                        ),
                                        Text(listing.description),
                                        Text('Price: ${listing.price} Tk'),
                                        Text('Size: ${listing.sizeSqFt} sq ft'),
                                        Text('Location: ${listing.location}'),
                                        const SizedBox(height: 8),
                                        ElevatedButton(
                                          onPressed: listing.bookingStatus == 'available'
                                              ? () => appState.bookHousingListing(listing.id)
                                              : () => appState.cancelHousingBooking(listing.id),
                                          child: Text(listing.bookingStatus == 'available' ? 'Book' : 'Cancel Booking'),
                                        ),
                                      ],
                                    ),
                                  ),
                                ],
                              ),
                            );
                          },
                        ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}