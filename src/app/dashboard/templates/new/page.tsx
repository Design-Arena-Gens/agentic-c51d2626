"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

type Field = {
  id: number;
  name: string;
  type: "text" | "number" | "rating";
};

export default function NewTemplatePage() {
  const [fields, setFields] = useState<Field[]>([]);

  const addField = () => {
    setFields([
      ...fields,
      { id: Date.now(), name: "", type: "text" },
    ]);
  };

  const updateField = (id: number, updatedField: Partial<Field>) => {
    setFields(
      fields.map((field) =>
        field.id === id ? { ...field, ...updatedField } : field
      )
    );
  };

  const removeField = (id: number) => {
    setFields(fields.filter((field) => field.id !== id));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Create New Template</h1>
      <div className="grid gap-4">
        <div>
          <Label htmlFor="template-name">Template Name</Label>
          <Input id="template-name" placeholder="e.g., Daily Mood Tracker" />
        </div>
        <div>
          <Label htmlFor="template-description">Description</Label>
          <Input
            id="template-description"
            placeholder="A short description of the template."
          />
        </div>
      </div>

      <h2 className="text-xl font-bold mt-8 mb-4">Fields</h2>
      <div className="space-y-4">
        {fields.map((field) => (
          <div key={field.id} className="flex items-center gap-4 p-4 border rounded-lg">
            <Input
              placeholder="Field Name"
              value={field.name}
              onChange={(e) => updateField(field.id, { name: e.target.value })}
              className="flex-grow"
            />
            <Select
              value={field.type}
              onValueChange={(value) =>
                updateField(field.id, { type: value as Field["type"] })
              }
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select a type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="text">Text</SelectItem>
                <SelectItem value="number">Number</SelectItem>
                <SelectItem value="rating">Rating (1-5)</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="destructive" onClick={() => removeField(field.id)}>
              Remove
            </Button>
          </div>
        ))}
      </div>

      <Button onClick={addField} variant="outline" className="mt-4">
        Add Field
      </Button>

      <div className="mt-8 flex justify-end">
        <Button>Save Template</Button>
      </div>
    </div>
  );
}
