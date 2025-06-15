import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import type { FormAction, FormFieldError } from "keycloakify/login/lib/useUserProfileForm";
import type { Attribute } from "keycloakify/login/KcContext";
import type { I18n } from "@/login/i18n";

import { getOptions, inputLabel } from "./utils";
// import FieldErrors from "./FieldErrors";
import AddRemoveButtonsMultiValuedAttribute from "./AddRemoveButtonsMultiValuedAttribute";

type CommonProps = {
    attribute: Attribute;
    dispatchFormAction: React.Dispatch<FormAction>;
    displayableErrors: FormFieldError[];
    i18n: I18n;
};

export function InputTag(props: CommonProps & { valueOrValues: string | string[]; fieldIndex: number | undefined }) {
    const { attribute, fieldIndex, dispatchFormAction, valueOrValues, i18n, displayableErrors } = props;
    const { advancedMsgStr } = i18n;

    return (
        <div className="space-y-2">
            <Input
                type={
                    attribute.annotations.inputType?.startsWith("html5-")
                        ? attribute.annotations.inputType.slice(6)
                        : attribute.annotations.inputType ?? "text"
                }
                id={attribute.name}
                name={attribute.name}
                value={typeof valueOrValues === "string" ? valueOrValues : valueOrValues[fieldIndex!]}
                className="h-10"
                aria-invalid={Boolean(displayableErrors.find(e => e.fieldIndex === fieldIndex))}
                disabled={attribute.readOnly}
                autoComplete={attribute.autocomplete}
                placeholder={
                    attribute.annotations.inputTypePlaceholder
                        ? advancedMsgStr(attribute.annotations.inputTypePlaceholder)
                        : undefined
                }
                {...Object.fromEntries(
                    Object.entries(attribute.html5DataAnnotations ?? {}).map(([k, v]) => [`data-${k}`, v])
                )}
                onChange={e =>
                    dispatchFormAction({
                        action: "update",
                        name: attribute.name,
                        valueOrValues:
                            fieldIndex != null
                                ? (valueOrValues as string[]).map((v, i) => (i === fieldIndex ? e.target.value : v))
                                : (e.target.value as any)
                    })
                }
                onBlur={() =>
                    dispatchFormAction({ action: "focus lost", name: attribute.name, fieldIndex })
                }
            />
            {fieldIndex != null && (
                <>
                    {/* <FieldErrors attribute={attribute} displayableErrors={displayableErrors} fieldIndex={fieldIndex} /> */}
                    <AddRemoveButtonsMultiValuedAttribute
                        attribute={attribute}
                        values={valueOrValues as string[]}
                        fieldIndex={fieldIndex}
                        dispatchFormAction={dispatchFormAction}
                        i18n={i18n}
                    />
                </>
            )}
        </div>
    );
}

export function TextareaTag(props: CommonProps & { valueOrValues: string }) {
    const { attribute, dispatchFormAction, valueOrValues } = props;
    return (
        <Textarea
            id={attribute.name}
            name={attribute.name}
            className="min-h-[100px] resize-y"
            value={valueOrValues}
            disabled={attribute.readOnly}
            aria-invalid={Boolean(props.displayableErrors.length)}
            onChange={e =>
                dispatchFormAction({
                    action: "update",
                    name: attribute.name,
                    valueOrValues: e.target.value
                })
            }
            onBlur={() =>
                dispatchFormAction({ action: "focus lost", name: attribute.name, fieldIndex: undefined })
            }
        />
    );
}

export function SelectTag(props: CommonProps & { valueOrValues: string | string[] }) {
    const { attribute, dispatchFormAction, displayableErrors, valueOrValues } = props;
    const multiple = attribute.annotations.inputType === "multiselect";
    const options = getOptions(attribute);

    return (
        <Select
            value={multiple ? undefined : (valueOrValues as string)}
            onValueChange={v =>
                dispatchFormAction({ action: "update", name: attribute.name, valueOrValues: v })
            }
        >
            <SelectTrigger className="h-10" aria-invalid={Boolean(displayableErrors.length)} />
            <SelectContent>
                {!multiple && <SelectItem value="">Select…</SelectItem>}
                {options.map(o => (
                    <SelectItem key={o} value={o}>
                        {inputLabel(props.i18n, attribute, o)}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}

export function InputTagSelects(props: CommonProps & { valueOrValues: string | string[] }) {
    const { attribute, dispatchFormAction, displayableErrors, valueOrValues, i18n } = props;
    const opts = getOptions(attribute);

    if (attribute.annotations.inputType === "select-radiobuttons") {
        return (
            <RadioGroup
                value={valueOrValues as string}
                onValueChange={v =>
                    dispatchFormAction({ action: "update", name: attribute.name, valueOrValues: v })
                }
                disabled={attribute.readOnly}
                aria-invalid={Boolean(displayableErrors.length)}
            >
                {opts.map(o => (
                    <div key={o} className="flex items-center space-x-2">
                        <RadioGroupItem value={o} id={`${attribute.name}-${o}`} />
                        <label htmlFor={`${attribute.name}-${o}`} className="text-sm text-gray-900">
                            {inputLabel(i18n, attribute, o)}
                        </label>
                    </div>
                ))}
            </RadioGroup>
        );
    }

    // multiselect-checkboxes
    return (
        <div className="space-y-3">
            {opts.map(o => (
                <div key={o} className="flex items-center space-x-2">
                    <Checkbox
                        id={`${attribute.name}-${o}`}
                        name={attribute.name}
                        value={o}
                        checked={Array.isArray(valueOrValues) ? valueOrValues.includes(o) : valueOrValues === o}
                        disabled={attribute.readOnly}
                        onCheckedChange={checked =>
                            dispatchFormAction({
                                action: "update",
                                name: attribute.name,
                                valueOrValues: Array.isArray(valueOrValues)
                                    ? checked
                                        ? [...valueOrValues, o]
                                        : valueOrValues.filter(v => v !== o)
                                    : checked
                                        ? o
                                        : ""
                            })
                        }
                        onBlur={() =>
                            dispatchFormAction({ action: "focus lost", name: attribute.name, fieldIndex: undefined })
                        }
                    />
                    <label htmlFor={`${attribute.name}-${o}`} className="text-sm text-gray-900">
                        {inputLabel(i18n, attribute, o)}
                    </label>
                </div>
            ))}
        </div>
    );
}
