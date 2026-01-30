
import { Injectable } from '@nestjs/common';
import { initTRPC } from '@trpc/server';
import { z } from 'zod';

@Injectable()
export class TrpcRouter {
    public readonly trpc = initTRPC.create();
    public readonly procedure = this.trpc.procedure;
    public readonly router = this.trpc.router;

    public readonly appRouter = this.router({
        hello: this.procedure
            .input(
                z.object({
                    name: z.string().optional(),
                }),
            )
            .query(({ input }) => {
                return {
                    greeting: `Hello ${input.name ?? 'world'}`,
                };
            }),
    });
}

export type AppRouter = TrpcRouter['appRouter'];
