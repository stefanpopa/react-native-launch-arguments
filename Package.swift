// swift-tools-version: 6.0
import PackageDescription

// Used by apps that install their iOS dependencies with Swift Package Manager
// (React Native 0.87 and newer). CocoaPods uses ReactNativeLaunchArguments.podspec.
//
// This package can't be built on its own: React Native links it into the app at
// ios/build/generated/autolinking/libs/ReactNativeLaunchArguments, and the
// dependency paths below are relative to that link.
let package = Package(
    name: "ReactNativeLaunchArguments",
    // React Native 0.87 rejects packages that require more than iOS 15.0
    platforms: [.iOS(.v15)],
    products: [
        .library(name: "ReactNativeLaunchArguments", targets: ["ReactNativeLaunchArguments"]),
    ],
    dependencies: [
        .package(name: "ReactNative", path: "../../../../xcframeworks"),
        .package(name: "React-GeneratedCode", path: "../../../ios"),
    ],
    targets: [
        .target(
            name: "ReactNativeLaunchArguments",
            dependencies: [
                .product(name: "ReactHeaders", package: "ReactNative"),
                .product(name: "ReactNativeHeaders", package: "ReactNative"),
                .product(name: "ReactNativeDependenciesHeaders", package: "ReactNative"),
                .product(name: "ReactAppHeaders", package: "React-GeneratedCode"),
            ],
            path: "ios",
            publicHeadersPath: ".",
            cSettings: [
                .define("RCT_NEW_ARCH_ENABLED", to: "1"),
            ],
            cxxSettings: [
                .define("RCT_NEW_ARCH_ENABLED", to: "1"),
                // Has to match the prebuilt React Native binaries
                .define("DEBUG", .when(configuration: .debug)),
                .define("NDEBUG", .when(configuration: .release)),
            ],
            linkerSettings: [
                .linkedFramework("Foundation"),
            ]
        ),
    ],
    cxxLanguageStandard: .cxx20
)
