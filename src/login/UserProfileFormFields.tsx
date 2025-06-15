import { useEffect, Fragment } from "react";
import type { UserProfileFormFieldsProps } from "keycloakify/login/UserProfileFormFieldsProps";
import type { KcContext } from "@/login/KcContext";
import type { I18n } from "@/login/i18n";

import { useUserProfileForm } from "keycloakify/login/lib/useUserProfileForm";

import { InputFieldByType, GroupLabel } from "@/components/ui";

export default function UserProfileFormFields(
  props: UserProfileFormFieldsProps<KcContext, I18n>
) {
  const {
    kcContext,
    i18n,
    onIsFormSubmittableValueChange,
    doMakeUserConfirmPassword,
    BeforeField,
    AfterField
  } = props;
  const { advancedMsg } = i18n;

  const {
    formState: { formFieldStates, isFormSubmittable },
    dispatchFormAction
  } = useUserProfileForm({ kcContext, i18n, doMakeUserConfirmPassword });

  useEffect(() => {
    onIsFormSubmittableValueChange(isFormSubmittable);
  }, [isFormSubmittable]);

  const groupNameRef = { current: "" };

  return (
    <div className="space-y-4">
      {formFieldStates.map(({ attribute, displayableErrors, valueOrValues }) => (
        <Fragment key={attribute.name}>
          <GroupLabel attribute={attribute} groupNameRef={groupNameRef} i18n={i18n} />

          {BeforeField && (
            <BeforeField
              attribute={attribute}
              dispatchFormAction={dispatchFormAction}
              displayableErrors={displayableErrors}
              valueOrValues={valueOrValues}
              i18n={i18n}
              kcClsx={() => ""}
            />
          )}

          <div className={`space-y-2 ${attribute.name === "password-confirm" && !doMakeUserConfirmPassword ? "hidden" : ""}`}>
            <div className="space-y-1">
              <label htmlFor={attribute.name} className="text-sm font-medium text-gray-700">
                {advancedMsg(attribute.displayName ?? "")}
                {attribute.required && <span className="text-red-500 ml-1">*</span>}
              </label>

              <div className="space-y-2">
                {attribute.annotations.inputHelperTextBefore && (
                  <p className="text-sm text-gray-500" id={`form-help-text-before-${attribute.name}`}>
                    {advancedMsg(attribute.annotations.inputHelperTextBefore)}
                  </p>
                )}

                <InputFieldByType
                  attribute={attribute}
                  valueOrValues={valueOrValues}
                  displayableErrors={displayableErrors}
                  dispatchFormAction={dispatchFormAction}
                  i18n={i18n}
                />

                {attribute.annotations.inputHelperTextAfter && (
                  <p className="text-sm text-gray-500" id={`form-help-text-after-${attribute.name}`}>
                    {advancedMsg(attribute.annotations.inputHelperTextAfter)}
                  </p>
                )}

                {AfterField && (
                  <AfterField
                    attribute={attribute}
                    dispatchFormAction={dispatchFormAction}
                    displayableErrors={displayableErrors}
                    valueOrValues={valueOrValues}
                    i18n={i18n}
                    kcClsx={() => ""}
                  />
                )}
              </div>
            </div>
          </div>
        </Fragment>
      ))}
    </div>
  );
}
