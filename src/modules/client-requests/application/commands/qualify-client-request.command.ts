export interface QualifyClientRequestCommand {
  readonly owner: string;
  readonly discoveryNotes: string;
  readonly estimatedValue?: number;
}
