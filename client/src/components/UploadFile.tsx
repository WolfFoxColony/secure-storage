import {useState} from "react";
import axios from "axios";
import {baseURL} from "../App.tsx";
import {useDropzone} from "react-dropzone";
import type {FileItem} from "./FileCard.tsx";
import {Button} from "@/components/ui/button";
import {Card, CardContent} from "@/components/ui/card";
import {cn} from "@/lib/utils";
import {FileIcon, Loader2, UploadCloud, X} from "lucide-react";
import {toast} from "sonner";

interface Props {
    getFiles: () => Promise<void>;
    setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
    setGalleryFiles: React.Dispatch<React.SetStateAction<FileItem[]>>;
}

const formatSize = (bytes: number) => bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(1)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

const UploadFiles = ({getFiles, setCurrentPage}: Props) => {
    const [files, setFiles] = useState<File[]>([]);
    const [uploading, setUploading] = useState(false);

    const {getRootProps, getInputProps, isDragActive} = useDropzone({onDrop: (acceptedFiles) => setFiles(prev => [...acceptedFiles, ...prev])});

    const removeFile = (index: number) => setFiles(prev => prev.filter((_, i) => i !== index));

    const handleUpload = async () => {
        if (files.length === 0) return;

        const formData = new FormData();
        files.forEach(file => formData.append("files", file));
        setUploading(true);

        try {
            await axios.post(`${baseURL}/upload`, formData);
            toast.success(`Uploaded ${files.length} file${files.length > 1 ? "s" : ""}`);
            setFiles([]);

            await getFiles();
            setCurrentPage(1);
        } catch (err) {
            if (axios.isAxiosError(err)) {
                console.log(err.response?.data.code);
                toast.error(err.response?.data.message ?? "Upload failed");
            }
            console.error("Upload error", err);
        } finally {
            setUploading(false);
        }
    }

    return (
        <Card className="bg-card backdrop-blur-md">
            <CardContent className="flex flex-col gap-4">
                <div {...getRootProps({className: cn("flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-primary/25 px-4 py-10 text-center transition-colors hover:border-primary/50 hover:bg-primary/5", isDragActive && "border-primary bg-primary/10")})}>
                    <input {...getInputProps()}/>
                    <UploadCloud className="size-8 text-primary"/>
                    <p className="text-sm">
                        {isDragActive ? "Drop the files here…" : "Drag 'n' drop some files here, or click to select files"}
                    </p>
                </div>

                {files.length > 0 && (
                    <ul className="flex flex-col gap-2">
                        {files.map((file, index) => (
                            <li key={`${file.name}-${index}`} className="flex items-center gap-3 rounded-lg border bg-background/40 px-3 py-2">
                                <FileIcon className="size-4 shrink-0 text-muted-foreground"/>
                                <span className="truncate text-sm">{file.name}</span>
                                <span className="ml-auto shrink-0 text-xs text-muted-foreground">{formatSize(file.size)}</span>
                                <Button variant="ghost" size="icon-xs" onClick={() => removeFile(index)} disabled={uploading} aria-label="Remove file">
                                    <X/>
                                </Button>
                            </li>
                        ))}
                    </ul>
                )}

                <div className="flex justify-end">
                    <Button disabled={uploading || files.length === 0} onClick={handleUpload} type="button">
                        {uploading ? <><Loader2 className="animate-spin"/> Uploading...</> : <><UploadCloud/> Upload</>}
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
};

export default UploadFiles;
