"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const tracker = {
  id: 1,
  name: "Daily Mood Tracker",
  fields: [
    { id: 1, name: "Mood", type: "rating" },
    { id: 2, name: "Energy", type: "rating" },
    { id: 3, name: "Notes", type: "text" },
  ],
};

const data = [
  { date: "2023-10-01", Mood: 4, Energy: 3 },
  { date: "2023-10-02", Mood: 5, Energy: 4 },
  { date: "2023-10-03", Mood: 3, Energy: 2 },
  { date: "2023-10-04", Mood: 4, Energy: 5 },
];

export default function TrackerPage({
  params,
}: {
  params: { trackerId: string };
}) {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">{tracker.name}</h1>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold mb-4">Log Today's Data</h2>
          <div className="space-y-4">
            {tracker.fields.map((field) => (
              <div key={field.id}>
                <Label htmlFor={`field-${field.id}`}>{field.name}</Label>
                {field.type === "rating" && (
                  <Input
                    id={`field-${field.id}`}
                    type="number"
                    min="1"
                    max="5"
                  />
                )}
                {field.type === "text" && (
                  <Input id={`field-${field.id}`} type="text" />
                )}
              </div>
            ))}
            <Button>Save Data</Button>
          </div>
        </div>
        <div>
          <h2 className="text-xl font-bold mb-4">Progress</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="Mood" stroke="#8884d8" />
              <Line type="monotone" dataKey="Energy" stroke="#82ca9d" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
