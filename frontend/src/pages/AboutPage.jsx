import React from 'react';
import Card from '../components/ui/Card';
import { Users, Target, Database, HelpCircle, BarChart2, FileDown, Zap, Leaf, Droplets, BookOpen, FlaskConical } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="max-w-5xl mx-auto p-4 md:p-6">
      <h1 className="text-4xl font-bold text-gray-800 mb-4 text-center">About Life-Time</h1>
      <p className="text-lg text-gray-600 text-center mb-8">
        An AI-Powered Decision Engine for Sustainable Metallurgy
      </p>

      {/* Mission */}
      <Card>
        <div className="flex items-center mb-4">
          <Target size={28} className="text-primary mr-3" />
          <h2 className="text-2xl font-semibold">Our Mission</h2>
        </div>
        <p className="text-gray-600">
          To empower the Indian metals and mining sector with an accessible, intelligent, and actionable tool 
          that embeds sustainability into core business decisions. We are transforming complex environmental 
          data into a competitive advantage, enabling a seamless transition towards a circular and profitable future.
        </p>
      </Card>

      {/* What is LCA & Methodology */}
      <div className="grid md:grid-cols-2 gap-8 mt-8">
        <Card>
          <div className="flex items-center mb-4">
            <HelpCircle size={28} className="text-primary mr-3" />
            <h2 className="text-2xl font-semibold">What is Life Cycle Assessment (LCA)?</h2>
          </div>
          <p className="text-gray-600">
            Life Cycle Assessment (LCA) is a standardized methodology for evaluating the environmental impacts 
            associated with all the stages of a product's life, from raw material extraction through to processing, 
            manufacturing, distribution, and use. While incredibly powerful, traditional LCA is often a slow, 
            expensive, and manual process reserved for specialists.
          </p>
        </Card>
        <Card>
          <div className="flex items-center mb-4">
            <Database size={28} className="text-primary mr-3" />
            <h2 className="text-2xl font-semibold">Our Solution: The "Life-Time" Platform</h2>
          </div>
          <p className="text-gray-600">
            "Life-Time" is an AI-powered decision engine that democratizes LCA, making it instant, intuitive, 
            and predictive. We've built a platform that allows engineers, managers, and policymakers to not only 
            assess their environmental footprint but also to simulate and optimize it in real-time.
          </p>
        </Card>
      </div>

      {/* Why Our Report is a Game-Changer */}
      <div className="mt-8">
        <Card>
          <div className="flex items-center mb-4">
            <BookOpen size={28} className="text-primary mr-3" />
            <h2 className="text-2xl font-semibold">Why Our LCA Report is a Game-Changer </h2>
          </div>
          <p className="text-gray-600 mb-3">
            Most reports are static, single-page documents. Our "Life-Time" report is a dynamic, multi-page 
            analytical brief that provides not just data, but actionable intelligence.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li><strong>Comprehensive:</strong> Goes beyond basic predictions to include performance scores, advanced circularity metrics, and a full "What-If" analysis.</li>
            <li><strong>Actionable:</strong> AI-generated recommendations and visual analysis guide users toward real solutions.</li>
            <li><strong>Professional:</strong> A clean, multi-page layout designed to be shared directly with management and stakeholders.</li>
          </ul>
        </Card>
      </div>

      {/* Methodology */}
      <div className="mt-8">
        <Card>
          <div className="flex items-center mb-4">
            <FlaskConical size={28} className="text-primary mr-3" />
            <h2 className="text-2xl font-semibold">Methodology: How We Calculate Our Values </h2>
          </div>
          <p className="text-gray-600 mb-3">
            Our platform is built on a foundation of data science and established environmental standards. 
            Here’s how each value in the report is calculated:
          </p>
          <ol className="list-decimal list-inside text-gray-600 space-y-3">
            <li><strong>AI-Powered Impact Predictions (GWP, Energy, Water):</strong> Powered by custom-trained XGBoost models (.pkl files) using material.csv data aggregated from ISO 14040/14044 compliant sources.</li>
            <li><strong>Performance Scoring:</strong> Benchmarks your prediction against industry percentiles, classifying results as Excellent, Good, Moderate, or High Impact.</li>
            <li><strong>Circularity Index (CI):</strong> A weighted score (40% scrap content, 30% CO₂ reduction, 30% energy reduction).</li>
            <li><strong>Life Cycle Performance Index (LCPI):</strong> Normalizes CO₂, Energy, Water, and CI into a single 0-100 score.</li>
            <li><strong>"What-If" Analysis Graphs:</strong> Runs 100 simulations across scrap % (1–100%) to plot smooth impact curves.</li>
          </ol>
        </Card>
      </div>

      {/* Features */}
      <div className="mt-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Platform Features</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <Zap size={24} className="text-yellow-500 mb-2" />
            <h3 className="font-semibold text-lg">Instant Impact Prediction</h3>
            <p className="text-gray-600 text-sm">
              Select your material, production route, and region to get immediate predictions for CO₂ Emissions (GWP), 
              Energy Consumption, and Water Usage, powered by our custom-trained ML models.
            </p>
          </Card>
          <Card>
            <Leaf size={24} className="text-green-500 mb-2" />
            <h3 className="font-semibold text-lg">Data-Driven Scoring System</h3>
            <p className="text-gray-600 text-sm">
              Our platform automatically rates your scenario as Excellent, Good, Moderate, or High Impact by 
              benchmarking against a comprehensive industry dataset.
            </p>
          </Card>
          <Card>
            <BarChart2 size={24} className="text-blue-500 mb-2" />
            <h3 className="font-semibold text-lg">"What-If" Analysis</h3>
            <p className="text-gray-600 text-sm">
              Run a full simulation to see how environmental impact changes as you vary recycled scrap content from 
              1% to 100%, visually identifying the optimal percentage.
            </p>
          </Card>
          <Card>
            <FileDown size={24} className="text-red-500 mb-2" />
            <h3 className="font-semibold text-lg">Professional PDF Reporting</h3>
            <p className="text-gray-600 text-sm">
              Generate a comprehensive, multi-page PDF report with all predictions, performance scores, 
              and "What-If" analysis graphs for easy stakeholder sharing.
            </p>
          </Card>
          <Card>
            <Droplets size={24} className="text-indigo-500 mb-2" />
            <h3 className="font-semibold text-lg">Circularity Index (CI)</h3>
            <p className="text-gray-600 text-sm">
              A powerful score that blends material circularity (scrap content %) with environmental performance 
              (CO₂ and energy reductions vs baseline).
            </p>
          </Card>
          <Card>
            <Target size={24} className="text-purple-500 mb-2" />
            <h3 className="font-semibold text-lg">Life Cycle Performance Index (LCPI)</h3>
            <p className="text-gray-600 text-sm">
              A unified "sustainability grade" that combines all key impacts into one score, 
              enabling high-level comparison and goal setting.
            </p>
          </Card>
        </div>
      </div>

      {/* How to Use */}
      <div className="mt-8">
        <Card>
          <h2 className="text-2xl font-semibold mb-3">How to Use the Tool</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li><strong>Select Your Scenario:</strong> Choose material, production route, and region.</li>
            <li><strong>View Instant Predictions:</strong> Results update immediately with impact scores.</li>
            <li><strong>Run "What-If" Analysis:</strong> Visualize the effect of increasing recycled content.</li>
            <li><strong>Download Your Report:</strong> Export a full professional PDF with one click.</li>
          </ul>
        </Card>
      </div>
            {/* Performance Scoring System */}
      <div className="mt-8">
        <Card>
          <div className="flex items-center mb-4">
            <BarChart2 size={28} className="text-primary mr-3" />
            <h2 className="text-2xl font-semibold">Performance Scoring System</h2>
          </div>
          <p className="text-gray-600 mb-4">
            To make our predictions actionable, we classify every scenario into percentile-based categories. 
            This provides instant context on where your process stands compared to the wider industry dataset.
          </p>

          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200 text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 text-left border-b">Range</th>
                  <th className="px-4 py-2 text-left border-b">Score Label</th>
                  <th className="px-4 py-2 text-left border-b">Meaning</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="px-4 py-2">0–25th percentile</td>
                  <td className="px-4 py-2 font-semibold text-green-600">Excellent</td>
                  <td className="px-4 py-2">Best-in-class, highly sustainable</td>
                </tr>
                <tr className="border-b">
                  <td className="px-4 py-2">25–50th percentile</td>
                  <td className="px-4 py-2 font-semibold text-blue-600">Good</td>
                  <td className="px-4 py-2">Better than average</td>
                </tr>
                <tr className="border-b">
                  <td className="px-4 py-2">50–75th percentile</td>
                  <td className="px-4 py-2 font-semibold text-yellow-600">Moderate</td>
                  <td className="px-4 py-2">Needs improvement</td>
                </tr>
                <tr>
                  <td className="px-4 py-2">75–100th percentile</td>
                  <td className="px-4 py-2 font-semibold text-red-600">High Impact</td>
                  <td className="px-4 py-2">Worst performers</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>


      {/* Team */}
      <div className="mt-8">
        <Card>
          <div className="flex items-center mb-4">
            <Users size={28} className="text-primary mr-3" />
            <h2 className="text-2xl font-semibold">The Team</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-gray-600">
            <div><strong>Saurabh Jadhav:</strong> ML Integrator (team leader)</div>
            <div><strong>Lakshuki Hatwar:</strong> ML Integrator</div>
            <div><strong>Siddhi Dhoke:</strong> Backend Developer</div>
            <div><strong>Ankur Yadav:</strong> Backend Developer</div>
            <div><strong>Ness Dubey:</strong> Frontend Developer</div>
            <div><strong>Pranjal Baghel:</strong> Frontend Developer</div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AboutPage;
