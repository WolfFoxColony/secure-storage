import {FileCard, type FileItem} from "./FileCard.tsx";
import {SkeletonCard} from "./SkeletonCard.tsx";
import {useCallback} from "react";
import {baseURL} from "../App.tsx";
import axios from "axios";
import {Input} from "@/components/ui/input";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import {FolderOpen, Search} from "lucide-react";
import {toast} from "sonner";

interface Props {
    galleryFiles: FileItem[];
    loading: boolean;
    getFiles: () => Promise<void>;
    search: string,
    setSearch: React.Dispatch<React.SetStateAction<string>>,
    sortBy: string,
    setSortBy: React.Dispatch<React.SetStateAction<string>>,
    filterByType: string,
    setFilterByType: React.Dispatch<React.SetStateAction<string>>,
    setCurrentPage: React.Dispatch<React.SetStateAction<number>>
}

const Gallery = ({galleryFiles, loading, getFiles, search, setSearch, sortBy, setSortBy, filterByType, setFilterByType, setCurrentPage}: Props) => {
    const renameFile = useCallback(async (id: string, originalName: string | null) => {
        try {
            await axios.patch(`${baseURL}/files/${id}`, {originalName});
            toast.success("File renamed");
            await getFiles();
        } catch (error) {
            console.error(error);
            toast.error("Failed to rename file");
        }
    }, [getFiles]);

    const handleDelete = useCallback(async (id: string) => {
        try {
            await axios.delete(`${baseURL}/files/${id}`);
            toast.success("File deleted");
            await getFiles();
        } catch (error) {
            console.error(error);
            toast.error("Failed to delete file");
        }
    }, [getFiles]);

    const html = loading
        ? <>{Array.from({length: 8}).map((_, index) => <SkeletonCard key={index}/>)}</>
        : <>{galleryFiles.map((file: FileItem) => <FileCard renameFile={renameFile} handleDelete={handleDelete} key={file.publicId} file={file}/>)}</>

    return (
        <div className="pt-8">
            <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative w-full sm:max-w-md">
                    <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"/>
                    <Input type="text" name="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search files..." className="bg-background/50 pl-8 backdrop-blur"/>
                </div>

                <div className="flex gap-3 sm:ml-auto">
                    <Select value={filterByType} onValueChange={(value) => {setFilterByType(value); setCurrentPage(1)}}>
                        <SelectTrigger className="w-36 bg-background/50 backdrop-blur" aria-label="Filter by type">
                            <SelectValue/>
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All types</SelectItem>
                            <SelectItem value="audio">Audio</SelectItem>
                            <SelectItem value="image">Images</SelectItem>
                            <SelectItem value="video">Video</SelectItem>
                            <SelectItem value="document">Document</SelectItem>
                        </SelectContent>
                    </Select>

                    <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger className="w-36 bg-background/50 backdrop-blur" aria-label="Sort by">
                            <SelectValue/>
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="newest">Newest</SelectItem>
                            <SelectItem value="oldest">Oldest</SelectItem>
                            <SelectItem value="name-asc">Name A-Z</SelectItem>
                            <SelectItem value="name-desc">Name Z-A</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            {!loading && galleryFiles.length === 0 ? (
                <div className="flex flex-col items-center gap-2 py-16 text-muted-foreground">
                    <FolderOpen className="size-10"/>
                    <p>No files yet</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {html}
                </div>
            )}
        </div>)
};

export default Gallery;
