import messages from "../messages/vi/shell.json";

export function useTranslations(namespace: "shell.customizer") {
  const root = namespace === "shell.customizer" ? messages.customizer : messages;
  return (key: string): string => {
    let value: unknown = root;
    for (const part of key.split(".")) {
      value =
        value && typeof value === "object" ? (value as Record<string, unknown>)[part] : undefined;
    }
    return typeof value === "string" ? value : key;
  };
}
