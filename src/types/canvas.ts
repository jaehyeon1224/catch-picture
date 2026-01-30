export interface DrawingCanvasHandle {
  getImageData: () => string;
  clear: () => void;
}

export interface DrawingCanvasProps {
  onClear: () => void;
}
