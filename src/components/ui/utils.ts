import type { Attribute } from "keycloakify/login/KcContext";
import type { I18n } from "@/login/i18n";

export function getOptions(attribute: Attribute): string[] {
  const fromVal = attribute.annotations.inputOptionsFromValidation;
  if (typeof fromVal === "string") {
    const validator = (attribute.validators as Record<string, { options?: string[] }>)[
      fromVal
    ];
    if (validator?.options) {
      return validator.options;
    }
  }
  return attribute.validators.options?.options ?? [];
}

export function inputLabel(i18n: I18n, attribute: Attribute, option: string) {
  const { advancedMsg } = i18n;
  if (attribute.annotations.inputOptionLabels) {
    return advancedMsg(attribute.annotations.inputOptionLabels[option] ?? option);
  }
  if (attribute.annotations.inputOptionLabelsI18nPrefix) {
    return advancedMsg(`${attribute.annotations.inputOptionLabelsI18nPrefix}.${option}`);
  }
  return option;
}
