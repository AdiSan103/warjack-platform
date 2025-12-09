import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from "@/components/ui/empty";
import { ArrowUpRightIcon, Search } from "lucide-react";
import React from "react";

function NotFound() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Search />
        </EmptyMedia>
        <EmptyTitle>Not Found</EmptyTitle>
        <EmptyDescription>
          You haven&apos;t created any projects yet. Get started by creating
          your first project.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex gap-2">
          <Button
            className="text-muted-foreground"
            size="sm"
            variant="link"
            asChild={true}
          >
            <a href="/">
              Back To Home Page <ArrowUpRightIcon />
            </a>
          </Button>
        </div>
      </EmptyContent>
    </Empty>
  );
}

export default NotFound;
