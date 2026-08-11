import { Input } from "@/components/ui/input";
import { Controller, useFormContext } from "react-hook-form";
import { X } from "lucide-react";

type Props = {
    name: string;
    placeholder?: string;
    label?: string;
};

const NTagsInput = ({ name, placeholder, label }: Props) => {
    const { control } = useFormContext();

    return (
        <Controller
            name={name}
            control={control}
            defaultValue={[]}
            render={({ field, fieldState }) => {
                const { value = [], onChange } = field;

                const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
                    if (e.key === "Enter" || e.key === ",") {
                        e.preventDefault();
                        const tag = e.currentTarget.value.trim();

                        if (tag && !value.includes(tag)) {
                            onChange([...value, tag]);
                        }
                        e.currentTarget.value = "";
                    }
                };

                const removeTag = (index: number) => {
                    const newTags = value.filter((_: string, i: number) => i !== index);
                    onChange(newTags);
                };

                return (
                    <div className="flex flex-col mb-3">
                        {label && (
                            <label className="mb-1 font-medium text-sm">{label}</label>
                        )}

                        <Input
                            placeholder={placeholder}
                            onKeyDown={handleKeyDown}
                            className="py-6"
                        />

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mt-2">
                            {value.map((tag: string, index: number) => (
                                <span
                                    key={index}
                                    className="flex items-center gap-1 bg-gray-200 px-2 py- rounded-md text-sm"
                                >
                                    {tag}
                                    <button
                                        type="button"
                                        onClick={() => removeTag(index)}
                                        className="hover:text-red-500"
                                    >
                                        <X size={14} />
                                    </button>
                                </span>
                            ))}
                        </div>

                        {fieldState.error && (
                            <p className="text-red-500 text-sm mt-1">
                                {fieldState.error.message}
                            </p>
                        )}
                    </div>
                );
            }}
        />
    );
};

export default NTagsInput;
