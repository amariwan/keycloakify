import { assert } from "keycloakify/tools/assert";
import type { Attribute } from "keycloakify/login/KcContext";
import type { I18n } from "@/login/i18n";

export function GroupLabel(props: {
    attribute: Attribute;
    groupNameRef: { current: string };
    i18n: I18n;
}) {
    const { attribute, groupNameRef, i18n } = props;
    const { advancedMsg } = i18n;

    if (attribute.group?.name !== groupNameRef.current) {
        groupNameRef.current = attribute.group?.name ?? "";

        if (groupNameRef.current !== "") {
            assert(attribute.group !== undefined);

            return (
                <div
                    className="mb-6"
                    {...Object.fromEntries(
                        Object.entries(attribute.group.html5DataAnnotations).map(([k, v]) => [`data-${k}`, v])
                    )}
                >
                    <div className="mb-2">
                        <h2 id={`header-${attribute.group.name}`} className="text-lg font-semibold text-gray-900">
                            {attribute.group.displayHeader
                                ? advancedMsg(attribute.group.displayHeader)
                                : attribute.group.name}
                        </h2>
                    </div>
                    {attribute.group.displayDescription && (
                        <p id={`description-${attribute.group.name}`} className="text-sm text-gray-500">
                            {advancedMsg(attribute.group.displayDescription)}
                        </p>
                    )}
                </div>
            );
        }
    }

    return null;
}
