import 'package:flutter/material.dart';

class ContactDetail {
  final String? department;
  final String? name;
  final String? designation;
  final String? email;
  final String? phone;
  final String? ext;
  final String? webpage;

  ContactDetail({
    this.department,
    this.name,
    this.designation,
    this.email,
    this.phone,
    this.ext,
    this.webpage,
  });
}

class ContactGroup {
  final String id;
  final String title;
  final List<ContactDetail> contacts;

  ContactGroup({
    required this.id,
    required this.title,
    required this.contacts,
  });
}

class StudentSupportHub extends StatelessWidget {
  const StudentSupportHub({super.key});

  @override
  Widget build(BuildContext context) {
    final academicHelpSubSections = [
      ContactGroup(
        id: 'ice-office-coordinator',
        title: 'ICE Department Faculty (Coordinator)',
        contacts: [
          ContactDetail(
            name: 'Mr. Md. Shahidul Islam Shimul',
            designation: 'Assistant Coordination Officer',
            email: 'iceoffice@daffodilvarsity.edu.bd',
            phone: '+8801811458828',
          ),
        ],
      ),
      ContactGroup(
        id: 'admission-international-helpline',
        title: 'Admission & International Helpline',
        contacts: [
          ContactDetail(
            department: 'General Admission',
            email: 'admission@daffodilvarsity.edu.bd',
            phone: '+8809617901212',
          ),
          ContactDetail(
            name: 'Mr. Md. Lazminur Alam',
            designation: 'Senior Assistant Director',
            department: 'International Admission',
            email: 'int.admission@daffodilvarsity.edu.bd',
            phone: '+8801713493051',
          ),
        ],
      ),
    ];

    final counselingServicesSubSections = [
      ContactGroup(
        id: 'faculty-contacts-counseling',
        title: 'Faculty Contacts',
        contacts: [
          ContactDetail(
            name: 'Engr. Md. Zahirul Islam',
            designation: 'Assistant Professor',
            email: 'zahirete@daffodilvarsity.edu.bd',
            phone: '+8801919477575',
            webpage: 'https://faculty.daffodilvarsity.edu.bd/profile/ice/zahirul.html',
          ),
          ContactDetail(
            name: 'Mr. Dipto Biswas',
            designation: 'Lecturer (Senior Scale)',
            email: 'dipto.ete@diu.edu.bd',
            phone: '+8801797252392',
            webpage: 'https://faculty.daffodilvarsity.edu.bd/profile/ice/dipto.html',
          ),
        ],
      ),
    ];

    return Padding(
      padding: const EdgeInsets.all(16.0),
      child: ListView(
        children: [
          const Text(
            'Academic Help',
            style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
            textAlign: TextAlign.center,
          ),
          ...academicHelpSubSections.map((group) => ExpansionTile(
                title: Text(group.title),
                children: group.contacts.map((contact) => ListTile(
                  title: Text(contact.name ?? contact.department ?? ''),
                  subtitle: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      if (contact.designation != null) Text(contact.designation!),
                      if (contact.email != null) Text('Email: ${contact.email}'),
                      if (contact.phone != null) Text('Phone: ${contact.phone}'),
                      if (contact.ext != null) Text('Ext: ${contact.ext}'),
                      if (contact.webpage != null) Text('Web: ${contact.webpage}'),
                    ],
                  ),
                )).toList(),
              )),
          const SizedBox(height: 20),
          const Text(
            'Counseling Services',
            style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
            textAlign: TextAlign.center,
          ),
          ...counselingServicesSubSections.map((group) => ExpansionTile(
                title: Text(group.title),
                children: group.contacts.map((contact) => ListTile(
                  title: Text(contact.name ?? contact.department ?? ''),
                  subtitle: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      if (contact.designation != null) Text(contact.designation!),
                      if (contact.email != null) Text('Email: ${contact.email}'),
                      if (contact.phone != null) Text('Phone: ${contact.phone}'),
                      if (contact.ext != null) Text('Ext: ${contact.ext}'),
                      if (contact.webpage != null) Text('Web: ${contact.webpage}'),
                    ],
                  ),
                )).toList(),
              )),
        ],
      ),
    );
  }
}