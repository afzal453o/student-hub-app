
import React from 'react';
import { useAppState } from '../context/AppStateContext';

interface ContactDetail {
  department?: string;
  name?: string;
  designation?: string;
  email?: string;
  phone?: string;
  ext?: string;
  webpage?: string;
}

interface ContactGroup {
  id: string;
  title: string;
  contacts: ContactDetail[];
}

export const StudentSupportHub: React.FC = () => {
  const { setActiveSection } = useAppState(); // Still available if needed for navigation elsewhere

  // Sub-sections for Academic Help card
  const academicHelpSubSections: ContactGroup[] = [
    {
      id: 'ice-office-coordinator',
      title: 'ICE Department Faculty (Coordinator)',
      contacts: [
        { name: 'Mr. Md. Shahidul Islam Shimul', designation: 'Assistant Coordination Officer', email: 'iceoffice@daffodilvarsity.edu.bd', phone: '+8801811458828' },
      ],
    },
    {
      id: 'admission-international-helpline',
      title: 'Admission & International Helpline',
      contacts: [
        { department: 'General Admission', email: 'admission@daffodilvarsity.edu.bd', phone: '+8809617901212' },
        { name: 'Mr. Md. Lazminur Alam', designation: 'Senior Assistant Director', department: 'International Admission', email: 'int.admission@daffodilvarsity.edu.bd', phone: '+8801713493051' },
      ],
    },
  ];

  // Sub-sections for Counseling Services card
  const counselingServicesSubSections: ContactGroup[] = [
    {
      id: 'faculty-contacts-counseling',
      title: 'Faculty Contacts',
      contacts: [
        { name: 'Engr. Md. Zahirul Islam', designation: 'Assistant Professor', email: 'zahirete@daffodilvarsity.edu.bd', phone: '+8801919477575', webpage: 'https://faculty.daffodilvarsity.edu.bd/profile/ice/zahirul.html' },
        { name: 'Mr. Dipto Biswas', designation: 'Lecturer (Senior Scale)', email: 'dipto.ete@diu.edu.bd', phone: '+8801797252392', webpage: 'https://faculty.daffodilvarsity.edu.bd/profile/ice/dipto.html' },
        { name: 'Mr. Md. Azizul Hakim', designation: 'Lecturer', email: 'hakim.ice@diu.edu.bd', phone: '01320792489', webpage: 'https://faculty.daffodilvarsity.edu.bd/profile/ice/azizulhakim.html' },
      ],
    },
  ];

  // The 'departmentContactsSubSections' constant is no longer needed.

  const renderContactCardContent = (groups: ContactGroup[]) => (
    <div className="space-y-6">
      {groups.map((group) => (
        <div key={group.id} className="border-l-4 border-gray-200 pl-4 py-2 bg-gray-50 rounded-md">
          <h4 className="text-xl font-bold text-gray-800 mb-3">{group.title}</h4>
          <ul className="space-y-3">
            {group.contacts.map((contact, index) => (
              <li key={index} className="text-gray-700 text-base">
                {contact.name && (
                  <p className="font-bold text-gray-900">{contact.name}</p>
                )}
                {contact.designation && (
                  <p className="text-sm text-gray-600 italic">{contact.designation}</p>
                )}
                {contact.department && !contact.name && ( // Only show department if no name, to avoid redundancy
                  <p className="font-bold text-gray-900">{contact.department}</p>
                )}
                {contact.email && (
                  <p className="flex items-center text-sm mt-1">
                    <svg className="w-4 h-4 mr-1 text-gray-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path></svg>
                    <a href={`mailto:${contact.email.split(',')[0].trim()}`} className="text-blue-600 hover:underline">{contact.email}</a>
                  </p>
                )}
                {contact.phone && (
                  <p className="flex items-center text-sm">
                    <svg className="w-4 h-4 mr-1 text-gray-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06L6.22 10.272a1 1 0 00-.215 1.015l1.832 3.865a1 1 0 001.444.172l2.36-1.896a1 1 0 00.34-.694l.74-4.435a1 1 0 01.986-.836H17a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V3z"></path></svg>
                    <a href={`tel:${contact.phone.replace(/[\s()-]/g, '')}`} className="text-blue-600 hover:underline">{contact.phone}{contact.ext && ` (Ext: ${contact.ext})`}</a>
                  </p>
                )}
                {contact.webpage && (
                  <p className="flex items-center text-sm">
                    <svg className="w-4 h-4 mr-1 text-gray-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z"></path><path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z"></path></svg>
                    <a href={contact.webpage} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Personal Webpage</a>
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );


  return (
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">Student Support Hub</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8"> {/* Changed to lg:grid-cols-2 for 2 cards */}
        {/* Card 1: Academic Help */}
        <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-blue-600">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">Academic Help</h3>
          {renderContactCardContent(academicHelpSubSections)}
        </div>

        {/* Card 2: Counseling Services */}
        <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-teal-500">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">Counseling Services</h3>
          {renderContactCardContent(counselingServicesSubSections)}
        </div>

        {/* The Department Contacts card has been removed */}
      </div>
    </div>
  );
};