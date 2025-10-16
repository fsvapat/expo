import ExpoModulesCore
import SwiftUI

final class TabBarProps: ExpoSwiftUI.ViewProps, CommonViewModifierProps {
  @Field var fixedSize: Bool?
  @Field var frame: FrameOptions?
  @Field var padding: PaddingOptions?
  @Field var testID: String?
  @Field var modifiers: ModifierArray?

  @Field var selectedIndex: Int?
  @Field var cartBadgeCount: Int?
  var onTabPress = EventDispatcher()
}

struct FSBottomTabsView: ExpoSwiftUI.View {
  @State var selectedIndex: Int = 0
  @State var cartBadgeCount: Int = 0
  @ObservedObject var props: TabBarProps

  init(props: TabBarProps) {
    self.props = props
  }

  var body: some SwiftUI.View {
    if #available(iOS 18.0, *) {
      TabView(selection: $selectedIndex) {
        // My Health Tab
        Tab("My Health", systemImage: "house.fill", value: 0) {
          Color.clear
        }

        // Orders Tab
        Tab("Orders", systemImage: "shippingbox.fill", value: 1) {
          Color.clear
        }

        // Profile Tab
        Tab("Profile", systemImage: "person.fill", value: 2) {
          Color.clear
        }

        // Cart Tab with badge
        Tab("Cart", systemImage: "cart.fill", value: 3) {
          Color.clear
        }
        .badge(cartBadgeCount > 0 ? Text(String(cartBadgeCount)) : nil)

        // Catalog Tab with search role (iOS 18+) - Last tab
        Tab(value: 4, role: .search) {
          NavigationStack {
            Color.clear
          }
          .searchable(text: Binding.constant(""), prompt: "Search catalog")
        }
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
      .contentShape(Rectangle())
      .modifier(CommonViewModifiers(props: props))
      .onChange(of: selectedIndex, perform: { newValue in
        if props.selectedIndex == newValue {
          return
        }
        let payload = [
          "index": newValue,
          "label": ""
        ]
        props.onTabPress(payload)
      })
      .onReceive(props.selectedIndex.publisher, perform: { newValue in
        selectedIndex = newValue
      })
    } else {
      // Fallback for iOS < 18
      Color.clear
    }
  }
}

