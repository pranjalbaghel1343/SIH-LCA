import React from 'react';
import Card from '../components/ui/Card';
import { Users, Target, Database } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">About the LCA Tool</h1>
      
      <Card>
        <div className="flex items-center mb-4">
          <Target size={28} className="text-primary mr-3" />
          <h2 className="text-2xl font-semibold">Our Mission</h2>
        </div>
        <p className="text-gray-600">
          Our mission is to empower businesses, policymakers, and researchers to make data-driven decisions that promote environmental sustainability. We believe that by providing accessible and transparent Life Cycle Assessment (LCA) data, we can collectively work towards a greener future. This tool is designed to simplify the complex process of evaluating the environmental impacts of materials and products.
        </p>
      </Card>

      <div className="grid md:grid-cols-2 gap-8 mt-8">
        <Card>
          <div className="flex items-center mb-4">
            <Database size={28} className="text-primary mr-3" />
            <h2 className="text-2xl font-semibold">Data & Methodology</h2>
          </div>
          <p className="text-gray-600">
            The data in this tool is aggregated from various public and private sources, focusing on cradle-to-gate analysis as per ISO 14040/14044 standards. Where data is missing, we employ machine learning regression models to provide accurate estimations, ensuring a complete and reliable dataset for your analysis.
          </p>
        </Card>
        <Card>
          <div className="flex items-center mb-4">
            <Users size={28} className="text-primary mr-3" />
            <h2 className="text-2xl font-semibold">The Team</h2>
          </div>
          <p className="text-gray-600">
            We are a passionate team of developers, data scientists, and sustainability experts dedicated to building tools that can make a real-world impact. This project was developed as part of a hackathon to showcase how technology can be used to address critical environmental challenges.
          </p>
        </Card>
      </div>
    </div>
  );
};

export default AboutPage;
