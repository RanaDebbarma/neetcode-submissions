class Solution {
    /**
     * @param {string[][]} tickets
     * @return {string[]}
     */
    findItinerary(tickets: string[][]): string[] {
        const path: string[] = [];
        const graph = new Map<string, string[]>();

        for (const [from, to] of tickets) {
            if (!graph.has(from)) graph.set(from, []);
            graph.get(from)!.push(to);
        }

        for (const destinations of graph.values()) {
            destinations.sort((a, b) => b.localeCompare(a));
        }

        const stack: string[] = ["JFK"];

        while (stack.length) {
            const currAirport = stack.at(-1)!;
            const nextAirports = graph.get(currAirport) ?? [];

            if (nextAirports.length) stack.push(nextAirports.pop()!);
            else path.push(stack.pop()!);
        }

        return path.reverse();
    }
}
