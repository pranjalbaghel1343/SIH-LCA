import React from 'react';
import { Zap, Droplets, Recycle, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const HomePage = ({ setActivePage }) => {
  return (
    <div className="text-center">
      <header className="py-16">
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
          Evaluate Environmental Impacts with Ease
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
          Our Life Cycle Assessment (LCA) tool helps you understand the environmental footprint of materials, from cradle to gate. Make informed decisions for a sustainable future.
        </p>
        <Button onClick={() => setActivePage('LCA Dashboard')} size="lg">
          Go to Dashboard <ArrowRight className="ml-2" />
        </Button>
      </header>

      <section className="py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-10">Key Features</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Card>
            <div className="flex justify-center mb-4">
                <Zap size={48} className="text-secondary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Energy Consumption</h3>
            <p className="text-gray-600">
              Analyze the energy (MJ/t) required for material production.
            </p>
          </Card>
          <Card>
            <div className="flex justify-center mb-4">
                <Droplets size={48} className="text-secondary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Water Usage</h3>
            <p className="text-gray-600">
              Track water consumption (m³/t) across different production routes.
            </p>
          </Card>
          <Card>
            <div className="flex justify-center mb-4">
                <Recycle size={48} className="text-secondary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">CO₂ Emissions</h3>
            <p className="text-gray-600">
              Measure the carbon footprint (kg CO₂/t) of materials.
            </p>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
