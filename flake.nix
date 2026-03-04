{
  description = "React Native + Expo development environment";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/25.11";
    pco-mobile.url = "git+ssh://git@github.com/planningcenter/pco-mobile.git?dir=nix";
  };

  outputs =
    {
      self,
      nixpkgs,
      pco-mobile,
    }:
    let
      system = "aarch64-darwin";

      pkgs = import nixpkgs {
        inherit system;

        config.allowUnfree = true;
        config.android_sdk.accept_license = true;
      };

      android = pkgs.callPackage pco-mobile.packages.androidEnv {
        platformVersions = [ "36" ];
        buildToolsVersions = [ "36.0.0" "35.0.0" ];
        emulatorArgs = {
          configOptions = {
            "hw.keyboard" = "yes";
            "hw.audioInput" = "no";
            "hw.audioOutput" = "no";
          };
        };
      };
      xcode = pkgs.callPackage pco-mobile.packages.xcodeEnv { xcodeVersion = "26.2.0"; };
    in
    {
      devShells.${system}.default = pkgs.mkShellNoCC {
        packages = [
          # android
          xcode
          pkgs.bun
          pkgs.watchman
        ];

        shellHook = android.shellHook + ''
        '';
      };

      apps.${system} = pco-mobile.apps;
    };
}
