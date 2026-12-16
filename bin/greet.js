#!/usr/bin/env node
import { greeting } from '../src/greeting.js';

// Only the first argument is used; there are no flags and further arguments are ignored.
process.stdout.write(`${greeting(process.argv[2])}\n`);
