export interface AppConfirmButton {
  text: string;
  style?: 'default' | 'cancel' | 'destructive';
  onPress?: () => void | Promise<void>;
}

export interface AppConfirmOptions {
  title: string;
  message?: string;
  buttons?: AppConfirmButton[];
}

type ConfirmListener = (options: AppConfirmOptions | null) => void;

let listener: ConfirmListener | null = null;
let pendingOptions: AppConfirmOptions | null = null;

export function showAppConfirm(options: AppConfirmOptions): void {
  if (listener) {
    listener(options);
    return;
  }
  pendingOptions = options;
}

export function subscribeToAppConfirm(
  nextListener: ConfirmListener,
): () => void {
  listener = nextListener;
  if (pendingOptions) {
    const queued = pendingOptions;
    pendingOptions = null;
    nextListener(queued);
  }
  return () => {
    if (listener === nextListener) {
      listener = null;
    }
  };
}
