import type { I18n } from "@/login/i18n";
import type { KcContext } from "@/login/KcContext";
import type { TemplateProps } from "keycloakify/login/TemplateProps";

import CardDefault from "@/login/components/Card";

export default function MainContent(props: TemplateProps<KcContext, I18n>) {
  // const { kcContext, i18n } = props;
  // const { msg } = i18n;
  // const { realm } = kcContext;

  return (
    <>
      <div className="mt-4 flex items-center text-center">
        <img
          src="https://www.reha-inside.de/images/logo.svg"
          alt="logo"
          className="h-[40px] w-[40px]"
          onError={e => {
            e.currentTarget.style.display = "none";
            const nextEl = e.currentTarget.nextElementSibling;
            if (nextEl) nextEl.removeAttribute("hidden");
          }}
        />
        <div>
          <h1 className="contents text-center text-4xl font-extrabold uppercase">
            {/* {msg("loginTitleHtml", realm.displayNameHtml)} */}
            Reha-Inside
          </h1>
        </div>
      </div>

      <div className="w-full max-w-sm md:max-w-3xl">
        <div className="flex flex-col gap-6">
          {/* Hier geben wir nur an CardDefault alle TemplateProps weiter */}
          <CardDefault {...props} />

          <div className="text-balance text-center text-sm text-muted-foreground">
            Bitte beachten Sie unser{" "}
            <a
              href="https://www.reha-inside.de/Impressum"
              className="underline underline-offset-4 hover:text-primary"
            >
              Impressum
            </a>
            , unsere{" "}
            <a
              href="https://www.reha-inside.de/Datenschutzhinweise"
              className="underline underline-offset-4 hover:text-primary"
            >
              Datenschutzrichtlinien
            </a>{" "}
            sowie die{" "}
            <a
              href="https://www.reha-inside.de/Nutzungsbedingungen"
              className="underline underline-offset-4 hover:text-primary"
            >
              Nutzungsbedingungen
            </a>
            .
          </div>
        </div>
      </div>
    </>
  );
}
