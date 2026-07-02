import React from 'react';

const Card = () => {
  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-md overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <img
          src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80"
          alt="Person"
          className="h-48 w-full object-cover"
        />

        <div className="p-6">
          <h2 className="text-xl font-semibold text-gray-900">John Anderson</h2>
          <p className="mt-1 text-sm font-medium text-gray-600">Senior Product Designer</p>

          <p className="mt-4 text-sm leading-6 text-gray-700">
            I create simple and effective digital experiences that help businesses
            connect with people in a clear way.
          </p>

          <div className="mt-5 border-t border-gray-200 pt-4 text-sm text-gray-700">
            <p>Email: john@brightlabs.com</p>
            <p>Phone: +1 (555) 014-7890</p>
            <p>Location: New York, USA</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;