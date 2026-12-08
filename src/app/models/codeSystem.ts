export class CodeSystem {
    shortName: string;
    name: string;
    // False when the code system's releases use the current file and package naming convention; true or not set for legacy
    legacyNamingConvention?: boolean;
}
