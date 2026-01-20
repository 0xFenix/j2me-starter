#!/usr/bin/env node

const inquirer = require('inquirer');
const fs = require('fs-extra');
const path = require('path');
const chalk = require('chalk');

async function init() {
  console.log(chalk.blue.bold('\n--- J2me Project Generator --- \n'));

  const answers = await inquirer.prompt([
    {
      type: 'input',
      name: 'projectName',
      message: 'Tên dự án J2me của bạn là gì?',
      default: 'my-j2me-app',
    }
  ]);

  const targetDir = path.join(process.cwd(), answers.projectName);

  // PROJECT TEMPLATE PATH
  const templateDir = path.resolve(__dirname, 'template');

  try {
    if (fs.existsSync(targetDir)) {
      console.log(chalk.red(`Lỗi: Thư mục ${answers.projectName} đã tồn tại rồi!`));
      return;
    }

    // Copy template
    await fs.copy(templateDir, targetDir);

    console.log(chalk.green.bold(`\nThành công! Dự án đã được tạo tại: ${targetDir}`));
    console.log(chalk.yellow(`\nTiếp theo hãy:`));
    console.log(`  cd ${answers.projectName}`);
    console.log(`  Mở bằng IntelliJ và Code thôi! 🚀\n`);

  } catch (err) {
    console.error(chalk.red('Đã xảy ra lỗi khi copy template:'), err);
  }
}

init();