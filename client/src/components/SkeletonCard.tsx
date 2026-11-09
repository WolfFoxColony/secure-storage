import {Card, CardContent} from "@/components/ui/card";
import {Skeleton} from "@/components/ui/skeleton";

export const SkeletonCard = () => {
    return (
        <Card className="pt-0 backdrop-blur-md">
            <Skeleton className="h-44 w-full rounded-none"/>
            <CardContent className="flex flex-col gap-2">
                <Skeleton className="h-4 w-3/4"/>
                <Skeleton className="h-3 w-1/3"/>
                <Skeleton className="h-3 w-1/2"/>
            </CardContent>
        </Card>
    );
};
