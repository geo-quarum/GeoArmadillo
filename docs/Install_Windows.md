Cloning on windows
__________________________

Setup the .ssh config to use the right files.

The .ssh config should be found here: C:\Users\Your_Username\.ssh\config
If this file does not exist, create it in this directory.

You might use `ssh-keygen.exe -t rsa -b4096` in a powershell to create a new key. Add this to the gitlab and try to checkout the git GeoBlocks afterwards.



Install npm
____________________

I recommend to use some kind of package manager for windows, e.g., chocolatey: https://chocolatey.org/install#individual

Follow the instruction on the page to install chocolatey.

Afterwards `choco install nodejs.install` setups node and npm for you.

Go to the geoblocks folder and rund `npm install .` to install all dependencies of the GeoAmarillo.

Run `npm run dev` to start the server. You should find GeoArmadillo on `localhost:5173`.


Install Quarum_library
__________________________
I recommend to use a virtual environment while installing the quarum library.
Conda might manage them for you. Check: https://docs.anaconda.com/free/miniconda/ for installer.


In a powershell run `conda init powershell`, if you run cmd, the command should be `conda init cmd.exe`.

Next, get the quarum_library project: https://gitlab.tu-dortmund.de/quarum/data_work_space

switch to the use_attrs branch with `git checkout use_attrs`.
Got to the quarum_library folder. There should be a `environment.yml` file.

Now create an environment with `conda env create --name quarum --file .\environment.yml`.
Activate the quarum environment `conda activate quarum` (Tab completion should work, but is slow in powershell).

Install the quarum_library into the quarum environment with ` pip install -e .`.
