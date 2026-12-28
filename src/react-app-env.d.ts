/// <reference types="react-scripts" />

declare const require: {
  context(
    directory: string,
    useSubdirectories?: boolean,
    regExp?: RegExp
  ): {
    keys(): string[];
    (id: string): string;
  };
};
