import {memo, useState} from 'react';
import {Card, CardContent, CardFooter} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {Badge} from "@/components/ui/badge";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger} from "@/components/ui/dialog";
import {AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger} from "@/components/ui/alert-dialog";
import {Check, Copy, ExternalLink, FileText, Music, Pencil, Trash2} from "lucide-react";

export interface FileItem {
    _id: string;
    originalName: string;
    url: string;
    publicId: string;
    mimetype: string;
    size: number;
    uploadedAt: string;
}

interface Props {
    file: FileItem;
    handleDelete: (id: string) => void;
    renameFile: (id: string, originalName: string | null) => void;
}

const formatSize = (bytes: number) => bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(2)} KB` : `${(bytes / 1024 / 1024).toFixed(2)} MB`;

export const FileCard = memo(({file, renameFile, handleDelete}: Props) => {
    const isImage = file.mimetype.startsWith("image/");
    const isVideo = file.mimetype.startsWith("video/");
    const isAudio = file.mimetype.startsWith("audio/");
    const isPdf = file.mimetype === "application/pdf";
    const [copied, setCopied] = useState(false);
    const [renameOpen, setRenameOpen] = useState(false);
    const [newName, setNewName] = useState(file.originalName);

    const typeLabel = isImage ? "Image" : isVideo ? "Video" : isAudio ? "Audio" : isPdf ? "PDF" : "Doc";

    const copyLink = async () => {
        await navigator.clipboard.writeText(file.url);
        setCopied(true);
        setTimeout(() => {setCopied(false)}, 2000);
    }

    const handleRename = (e: React.FormEvent) => {
        e.preventDefault();
        const name = newName.trim();
        if (!name || name === file.originalName) {
            setRenameOpen(false);
            return;
        }
        renameFile(file._id, name);
        setRenameOpen(false);
    }

    return (
        <Card className="pt-0 backdrop-blur-md transition-shadow hover:ring-primary/30">
            <div className="relative flex h-44 items-center justify-center bg-background/40">
                {isImage && <img src={file.url} alt={file.originalName} className="h-full w-full object-cover"/>}
                {isVideo && (
                    <video controls className="h-full w-full object-cover">
                        <source src={file.url} type={file.mimetype}/>
                    </video>
                )}
                {isAudio && (
                    <div className="flex w-full flex-col items-center gap-4 px-3">
                        <Music className="size-10 text-primary/70"/>
                        <audio controls className="w-full">
                            <source src={file.url} type={file.mimetype}/>
                        </audio>
                    </div>
                )}
                {!isImage && !isVideo && !isAudio && (
                    <div className="flex flex-col items-center gap-3">
                        <FileText className="size-12 text-primary/70"/>
                        <Button variant="link" size="sm" asChild>
                            <a href={file.url} target="_blank" rel="noreferrer">
                                {isPdf ? "Open PDF" : "Open file"} <ExternalLink/>
                            </a>
                        </Button>
                    </div>
                )}
                <Badge variant="secondary" className="absolute top-2 left-2 backdrop-blur">{typeLabel}</Badge>
            </div>

            <CardContent className="flex flex-1 flex-col gap-1">
                <h4 className="truncate font-medium" title={file.originalName}>{file.originalName}</h4>
                <p className="text-xs text-muted-foreground">{formatSize(file.size)}</p>
                <p className="text-xs text-muted-foreground">
                    {new Date(file.uploadedAt).toLocaleTimeString('en-US', {day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'})}
                </p>
            </CardContent>

            <CardFooter className="gap-1 border-t bg-transparent">
                <Dialog open={renameOpen} onOpenChange={(open) => {setRenameOpen(open); if (open) setNewName(file.originalName)}}>
                    <DialogTrigger asChild>
                        <Button variant="ghost" size="icon-sm" aria-label="Rename" title="Rename"><Pencil/></Button>
                    </DialogTrigger>
                    <DialogContent>
                        <form onSubmit={handleRename} className="flex flex-col gap-4">
                            <DialogHeader>
                                <DialogTitle>Rename file</DialogTitle>
                                <DialogDescription>Enter a new name for this file.</DialogDescription>
                            </DialogHeader>
                            <div className="flex flex-col gap-2">
                                <Label htmlFor={`rename-${file._id}`}>File name</Label>
                                <Input id={`rename-${file._id}`} value={newName} onChange={(e) => setNewName(e.target.value)} autoFocus/>
                            </div>
                            <DialogFooter>
                                <DialogClose asChild>
                                    <Button type="button" variant="outline">Cancel</Button>
                                </DialogClose>
                                <Button type="submit" disabled={!newName.trim()}>Save</Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>

                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon-sm" aria-label="Delete" title="Delete" className="hover:text-destructive"><Trash2/></Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Delete this file?</AlertDialogTitle>
                            <AlertDialogDescription>
                                “{file.originalName}” will be permanently removed. This can't be undone.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction variant="destructive" onClick={() => handleDelete(file._id)}>Delete</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>

                <Button variant="outline" size="sm" onClick={copyLink} className="ml-auto">
                    {copied ? <><Check/> Copied!</> : <><Copy/> Copy link</>}
                </Button>
            </CardFooter>
        </Card>
    );
});
