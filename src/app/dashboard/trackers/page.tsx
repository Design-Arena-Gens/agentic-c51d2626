import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";

const trackers = [
  {
    id: 1,
    name: "Daily Mood Tracker",
    description: "Assigned by Dr. Smith.",
  },
  {
    id: 2,
    name: "Workout Log",
    description: "Assigned by Coach John.",
  },
];

export default function TrackersPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">My Trackers</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {trackers.map((tracker) => (
          <Card key={tracker.id}>
            <CardHeader>
              <CardTitle>{tracker.name}</CardTitle>
              <CardDescription>{tracker.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href={`/dashboard/trackers/${tracker.id}`}>
                <Button>Enter Data</Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
