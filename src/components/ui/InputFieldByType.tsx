import type { FormAction, FormFieldError } from "keycloakify/login/lib/useUserProfileForm";
import type { Attribute } from "keycloakify/login/KcContext";
import type { I18n } from "@/login/i18n";

import { TextareaTag, SelectTag, InputTag, InputTagSelects } from "./InputTags";
import { PasswordWrapper } from "./PasswordWrapper";

type Props = {
    attribute: Attribute;
    valueOrValues: string | string[];
    displayableErrors: FormFieldError[];
    dispatchFormAction: React.Dispatch<FormAction>;
    i18n: I18n;
};

export function InputFieldByType(props: Props) {
    const { attribute, valueOrValues } = props;

    switch (attribute.annotations.inputType) {
        case "textarea":
            return <TextareaTag {...props} valueOrValues={Array.isArray(valueOrValues) ? valueOrValues.join(", ") : valueOrValues} />;

        case "select":
        case "multiselect":
            return <SelectTag {...props} />;

        case "select-radiobuttons":
        case "multiselect-checkboxes":
            return <InputTagSelects {...props} />;

        default: {
            if (Array.isArray(valueOrValues)) {
                return (
                    <div className="space-y-2">
                        {valueOrValues.map((_, i) => (
                            <InputTag key={i} {...props} fieldIndex={i} />
                        ))}
                    </div>
                );
            }

            const node = <InputTag {...props} fieldIndex={undefined} />;

            if (attribute.name === "password" || attribute.name === "password-confirm") {
                return (
                    <PasswordWrapper passwordInputId={attribute.name} i18n={props.i18n}>
                        {node}
                    </PasswordWrapper>
                );
            }

            return node;
        }
    }
}
