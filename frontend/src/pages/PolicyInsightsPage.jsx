import React from 'react';
import Card from '../components/ui/Card';
import { Lightbulb, TrendingUp, ShieldCheck } from 'lucide-react';

const PolicyInsightsPage = () => {
    // In a real app, these would come from an API
    const recommendations = [
        {
            icon: <TrendingUp className="text-secondary" />,
            title: "Incentivize Secondary Routes",
            description: "Our analysis shows that secondary production routes for materials like Aluminum have up to 95% lower energy consumption. Policies such as tax credits for using recycled content can significantly reduce overall industry emissions."
        },
        {
            icon: <Lightbulb className="text-secondary" />,
            title: "Promote High-Scrap Content",
            description: "Increasing net scrap content from 20% to 50% in steel production could lower CO₂ emissions by an estimated 30%. Government subsidies for scrap collection and processing infrastructure are recommended."
        },
        {
            icon: <ShieldCheck className="text-secondary" />,
            title: "Region-Specific Energy Grid Improvements",
            description: "Regions with a high carbon intensity in their energy grid show disproportionately high impacts. Investing in renewable energy infrastructure in these specific regions offers the highest return on emission reduction for the manufacturing sector."
        }
    ];

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Policy Insights & Recommendations</h1>
            <p className="text-lg text-gray-600 mb-8">
                Leveraging machine learning and optimization models on the LCA data, we can derive actionable policy suggestions to guide sustainable development.
            </p>

            <div className="space-y-6">
                {recommendations.map((rec, index) => (
                    <Card key={index}>
                        <div className="flex items-start">
                            <div className="flex-shrink-0 h-12 w-12 flex items-center justify-center rounded-full bg-accent">
                                {rec.icon}
                            </div>
                            <div className="ml-4">
                                <h3 className="text-xl font-semibold text-gray-800">{rec.title}</h3>
                                <p className="mt-1 text-gray-600">{rec.description}</p>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default PolicyInsightsPage;
