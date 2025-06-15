import { Button } from "@/components/ui/button";
import type { FormAction } from "keycloakify/login/lib/useUserProfileForm";
import type { Attribute } from "keycloakify/login/KcContext";
import type { I18n } from "@/login/i18n";

import { getButtonToDisplayForMultivaluedAttributeField } from "keycloakify/login/lib/useUserProfileForm";

export default function AddRemoveButtonsMultiValuedAttribute(props: {
    attribute: Attribute;
    values: string[];
    fieldIndex: number;
    dispatchFormAction: React.Dispatch<Extract<FormAction, { action: "update" }>>;
    i18n: I18n;
}) {
    const { attribute, values, fieldIndex, dispatchFormAction, i18n } = props;
    const { msg } = i18n;
    const { hasAdd, hasRemove } = getButtonToDisplayForMultivaluedAttributeField({
        attribute,
        values,
        fieldIndex
    });

    const postfix = `-${attribute.name}-${fieldIndex + 1}`;

    return (
        <div className="flex items-center gap-2 mt-2">
            {hasRemove && (
                <Button
                    id={`kc-remove${postfix}`}
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                        dispatchFormAction({
                            action: "update",
                            name: attribute.name,
                            valueOrValues: values.filter((_, i) => i !== fieldIndex)
                        })
                    }
                >
                    {msg("remove")}
                </Button>
            )}
            {hasAdd && (
                <Button
                    id={`kc-add${postfix}`}
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                        dispatchFormAction({
                            action: "update",
                            name: attribute.name,
                            valueOrValues: [...values, ""]
                        })
                    }
                >
                    {msg("addValue")}
                </Button>
            )}
        </div>
    );
}
