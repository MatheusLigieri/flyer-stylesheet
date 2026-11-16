import { useState } from "react";
import { Segmented } from "flyer-react";

export default function SegmentadoDemo() {
  const [lang, setLang] = useState<"pt-br" | "en">("pt-br");
  return (
    <Segmented
      label="Idioma"
      value={lang}
      onChange={setLang}
      options={[
        { value: "pt-br", label: "PT" },
        { value: "en", label: "EN" },
      ]}
    />
  );
}
