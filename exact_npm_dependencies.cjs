const args = process.argv.slice(2);

const package_lock_directory = args[0] ?? ".";

const package_lock_full_path = `${package_lock_directory}/package-lock.json`;

console.info(
	`Attempting to grab package lock file contents at: ${package_lock_full_path}\n`
);

const package_lock = require(package_lock_full_path);

const dependencies = package_lock.packages[""].dependencies;
const dev_dependencies = package_lock.packages[""].devDependencies;

const all_dependencies = [];

if (typeof dependencies === "object") {
	all_dependencies.push(...Object.keys(dependencies));
}

if (typeof dev_dependencies === "object") {
	all_dependencies.push(...Object.keys(dev_dependencies));
}

console.info("save-exact npm commands for currently locked dependencies:");

for (const dependency of all_dependencies) {
	const lockfile_dependency_version =
		package_lock.packages[`node_modules/${dependency}`].version;
	const npm_command = `npm install --save-exact ${dependency}@${lockfile_dependency_version}`;

	console.info(`    ${npm_command}`);
}
