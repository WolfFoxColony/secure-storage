import Gallery from "./components/Gallery.tsx";
import {useCallback, useEffect, useState} from "react";
import axios from "axios";
import type {FileItem} from "./components/FileCard.tsx";
import UploadFile from "./components/UploadFile.tsx";
import {Button} from "@/components/ui/button";
import {Toaster} from "@/components/ui/sonner";
import {ChevronLeft, ChevronRight, ShieldCheck} from "lucide-react";
import bgCat from "./assets/bg-cat.jpg";

//export const baseURL = "http://localhost:4000";
export const baseURL = "https://secure-storage-react-mongodb-node-js.onrender.com";

export default function App() {
    const [galleryFiles, setGalleryFiles] = useState<FileItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("newest");
    const [debouncedSearch, setDebouncedSearch] = useState(search);
    const [filterByType, setFilterByType] = useState("all");

    useEffect(() => {
        const timeout = setTimeout(() => setDebouncedSearch(search), 1500);
        return () => clearTimeout(timeout);
    }, [search]);

    const getFiles = useCallback(async () => {
        try {
            setLoading(true);

            const res = await axios.get(`${baseURL}/files`, {params: {page: currentPage, limit: 8, search: debouncedSearch, sort: sortBy, type: filterByType}});

            setGalleryFiles(res.data.files);
            setTotalPages(res.data.totalPages);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, [currentPage, debouncedSearch, sortBy, filterByType]);

    useEffect(() => {
        getFiles()
    }, [getFiles]);

    return <div className="relative min-h-screen bg-background text-foreground">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[80vh] min-h-[480px] overflow-hidden">
            <img src={bgCat} alt="" className="h-full w-full object-cover object-[center_20%]"/>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent from-35% via-background/70 via-70% to-background"/>
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,transparent_45%,var(--background)_100%)]"/>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-7">
            <header className="mb-10 flex min-h-[38vh] items-end gap-3">
                <div className="flex size-10 items-center justify-center rounded-full border border-primary/30 bg-background/40 backdrop-blur">
                    <ShieldCheck className="size-5 text-primary"/>
                </div>
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">Secure Storage</h1>
                    <p className="text-sm text-muted-foreground">Your files, quietly watched over</p>
                </div>
            </header>

            <UploadFile getFiles={getFiles} setCurrentPage={setCurrentPage} setGalleryFiles={setGalleryFiles}/>
            <Gallery getFiles={getFiles} galleryFiles={galleryFiles} loading={loading} search={search} setSearch={setSearch} sortBy={sortBy} setSortBy={setSortBy} filterByType={filterByType} setFilterByType={setFilterByType} setCurrentPage={setCurrentPage}/>

            <div className="mt-10 flex items-center justify-center gap-3">
                <Button variant="outline" disabled={currentPage === 1} onClick={() => setCurrentPage(prev => prev - 1)}>
                    <ChevronLeft/> Previous
                </Button>
                <span className="min-w-16 text-center text-sm text-muted-foreground">{currentPage} / {totalPages}</span>
                <Button variant="outline" disabled={currentPage >= totalPages} onClick={() => setCurrentPage(prev => prev + 1)}>
                    Next <ChevronRight/>
                </Button>
            </div>
        </div>

        <Toaster richColors position="bottom-right"/>
    </div>
}
