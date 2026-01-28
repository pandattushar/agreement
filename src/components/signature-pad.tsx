"use client";

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Pen } from 'lucide-react';

export function SignaturePad() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [signature, setSignature] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const getCoordinates = (event: MouseEvent | TouchEvent): { x: number; y: number } | undefined => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();

    if (event instanceof MouseEvent) {
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    }
    if (event.touches && event.touches.length > 0) {
      return { x: event.touches[0].clientX - rect.left, y: event.touches[0].clientY - rect.top };
    }
  };

  const startDrawing = (event: MouseEvent | TouchEvent) => {
    event.preventDefault();
    const coords = getCoordinates(event);
    if (coords && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        context.beginPath();
        context.moveTo(coords.x, coords.y);
        setIsDrawing(true);
      }
    }
  };

  const draw = (event: MouseEvent | TouchEvent) => {
    event.preventDefault();
    if (!isDrawing) return;
    const coords = getCoordinates(event);
    if (coords && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        context.lineTo(coords.x, coords.y);
        context.stroke();
      }
    }
  };

  const stopDrawing = () => {
    if (isDrawing && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        context.closePath();
      }
      setIsDrawing(false);
    }
  };

  const clearCanvas = () => {
    if (canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        context.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      }
    }
  };
  
  const saveSignature = () => {
    if (canvasRef.current) {
      const dataUrl = canvasRef.current.toDataURL('image/png');
      setSignature(dataUrl);
      setIsDialogOpen(false);
    }
  };
  
  useEffect(() => {
    if (isDialogOpen && canvasRef.current) {
        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        if (context) {
            context.strokeStyle = '#333';
            context.lineWidth = 2;
            context.lineCap = 'round';
            context.lineJoin = 'round';
        }

        canvas.addEventListener('mousedown', startDrawing);
        canvas.addEventListener('mousemove', draw);
        window.addEventListener('mouseup', stopDrawing);
        
        canvas.addEventListener('touchstart', startDrawing, { passive: false });
        canvas.addEventListener('touchmove', draw, { passive: false });
        window.addEventListener('touchend', stopDrawing);

        return () => {
            canvas.removeEventListener('mousedown', startDrawing);
            canvas.removeEventListener('mousemove', draw);
            window.removeEventListener('mouseup', stopDrawing);
            
            canvas.removeEventListener('touchstart', startDrawing);
            canvas.removeEventListener('touchmove', draw);
            window.removeEventListener('touchend', stopDrawing);
        };
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDialogOpen, isDrawing]);

  return (
    <div className="w-full max-w-sm h-32 flex flex-col justify-end items-center">
      <div className="w-full h-full flex items-center justify-center border-b-2 border-dashed border-muted-foreground/50">
        {signature ? (
          <Image src={signature} alt="User signature" width={200} height={80} className="object-contain" />
        ) : (
          <p className="text-muted-foreground text-sm italic">Signature Area</p>
        )}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogTrigger asChild>
          <Button variant="outline" className="mt-4 no-print">
            <Pen className="mr-2 h-4 w-4" />
            Add Signature
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md no-print">
          <DialogHeader>
            <DialogTitle>Sign Here</DialogTitle>
            <DialogDescription>
              Use your mouse or finger to draw your signature.
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center justify-center p-2 rounded-md bg-white">
            <canvas
              ref={canvasRef}
              width={400}
              height={200}
              className="border border-gray-300 rounded-md cursor-crosshair touch-none"
            />
          </div>
          <DialogFooter className="justify-between">
            <Button variant="ghost" onClick={clearCanvas}>Clear</Button>
            <DialogClose asChild>
                <Button onClick={saveSignature}>Save Signature</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
