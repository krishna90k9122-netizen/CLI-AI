import chalk from "chalk";

export const title=(text)=>chalk.cyan.bold(text);
export const success=(text)=>chalk.cyan.green(text);
export const error=(text)=>chalk.cyan.red(text);
export const warning=(text)=>chalk.cyan.yellow(text);
export const info=(text)=>chalk.cyan.blue(text);

