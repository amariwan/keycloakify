import { CancelButton, SubmitButton } from "@/components/ui/button";
import React from "react";

interface PropsBtn {
  id?: string;
  label?: string;
  value?: string;
  name?: string;
  isVisible?: boolean;
  className?: string;
  onClick?: () => void;
}

interface ConfirmationActionsProps {
  actionUrl?: string;
  method?: "post" | "get";
  confirmProps?: PropsBtn;
  cancelProps?: PropsBtn;
  showCancel?: boolean;
  className?: string;
}


export const ConfirmationActions: React.FC<ConfirmationActionsProps> = ({
  confirmProps,
  cancelProps,
  className = "",
}) => {
  return (
    <div className={`form-actions flex flex-col md:flex-row gap-4 w-full ${className}`}>
      {confirmProps?.isVisible && (
        <SubmitButton
          id={confirmProps.id}
          name={confirmProps.name || confirmProps.id}
          value={confirmProps.value || confirmProps.label}
          className={`w-full ${confirmProps.className || ""}`}
          onClick={confirmProps.onClick}
          type="submit"
        >
          {confirmProps.label}
        </SubmitButton>
      )}

      {cancelProps?.isVisible && (
        <CancelButton
          id={cancelProps.id}
          name={cancelProps.name || cancelProps.id}
          value={cancelProps.value || cancelProps.label}
          className={`w-full ${cancelProps.className || ""}`}
          onClick={cancelProps.onClick}
          type="button"
          variant="secondary"
        >
          {cancelProps.label}
        </CancelButton>
      )}
    </div>
  );
};
