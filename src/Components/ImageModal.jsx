import { Dialog, DialogContent } from "./ui/dialog";

export function ImageModal({ isOpen, onOpenChange, selectedImage }) {
  console.log(selectedImage);
  
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className=" max-w-6xl max-h-[90vh] p-0 border-none">
        <img
          src={selectedImage}      loading="lazy"
          alt="Gallery Image"
          className="w-full h-full object-contain"
        />
      </DialogContent>
    </Dialog>
  );
}