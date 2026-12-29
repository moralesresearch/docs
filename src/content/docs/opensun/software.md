---
title: Software
description: Science and engineering tools, MATLAB, Vivado, LC-3 and OpenOffice.
sidebar:
  order: 7
---

Install anything from Arch with `doas pacman -S <name>`. The sets below can also
be chosen in the installer.

## Science tools

```sh
doas pacman -Syu opensun-science
```

GNU Octave, gnuplot, Python (NumPy, SciPy, Matplotlib, pandas, SymPy,
scikit-learn, IPython, JupyterLab) and R. x86_64 also gets Maxima and the MATLAB
installer.

## Engineering tools

```sh
doas pacman -Syu opensun-engineering
```

LC-3 assembler and simulator, Icarus Verilog, Verilator, Yosys, GTKWave,
ngspice, OpenOCD, openFPGALoader, GDB, picocom, pySerial and CMake. x86_64 also
gets the LC-3 graphical editor and simulator, the Arm embedded toolchain
(`arm-none-eabi-gcc`) and the Vivado installer.

The LC-3 command-line tools are `lc3-assembler` and `lc3-simulator`. The grader
framework is in `/usr/share/lc3tools/test`.

## MATLAB (x86_64)

MATLAB is not free software and is not included. You need a MathWorks license
(personal, campus or trial).

Use **Install MATLAB** in the menu, or:

```sh
doas opensun-matlab-install
doas opensun-matlab-install --release R2026b --products "MATLAB Simulink"
```

It downloads MathWorks' package manager and installs into
`/opt/MATLAB/<release>`, which takes several gigabytes. Sign in with your
MathWorks account when MATLAB first starts.

## Vivado (x86_64)

AMD's license does not allow us to include or download Vivado for you.

1. Download AMD's **Unified Installer for Linux** (`.bin`) from
   [AMD's download page](https://www.xilinx.com/support/download.html) with a
   free AMD account.
2. Use **Install Vivado** in the menu, or run this as yourself, without `doas`:

   ```sh
   opensun-vivado-install ~/Downloads/FPGAs_AdaptiveSoCs_Unified_SDI_*_Lin64.bin
   ```

3. Choose `/opt/Xilinx` as the installation folder. Leave **Install cable
   drivers** unticked. OpenSun OS already lets you program Digilent and AMD
   boards over USB.

## Apache OpenOffice

```sh
doas pacman -S openoffice
```

It is too big for the ISO, so it installs from the `[opensun]` repository into
`/opt/openoffice4`.

## Printing and Bluetooth

Both are included. Printers are set up in **Print Settings**.
