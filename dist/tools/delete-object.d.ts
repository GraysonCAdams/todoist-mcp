import { z } from 'zod';
declare const deleteObject: {
    name: "delete-object";
    description: string;
    parameters: {
        type: z.ZodEnum<{
            filter: "filter";
            comment: "comment";
            task: "task";
            project: "project";
            section: "section";
            label: "label";
        }>;
        id: z.ZodString;
    };
    outputSchema: {
        deletedEntity: z.ZodObject<{
            type: z.ZodEnum<{
                filter: "filter";
                comment: "comment";
                task: "task";
                project: "project";
                section: "section";
                label: "label";
            }>;
            id: z.ZodString;
        }, z.core.$strip>;
        success: z.ZodBoolean;
    };
    annotations: {
        readOnlyHint: false;
        destructiveHint: true;
        idempotentHint: true;
    };
    execute(args: {
        type: "filter" | "comment" | "task" | "project" | "section" | "label";
        id: string;
    }, client: import('@doist/todoist-api-typescript').TodoistApi): Promise<{
        textContent: string;
        structuredContent: {
            deletedEntity: {
                type: "filter" | "comment" | "task" | "project" | "section" | "label";
                id: string;
            };
            success: true;
        };
    }>;
};
export { deleteObject };
//# sourceMappingURL=delete-object.d.ts.map