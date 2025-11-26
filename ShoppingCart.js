import java.util.*;

public class ShoppingCart {
    // ArrayList علشان نخزن الأطباق في السلة
    static ArrayList<String> cartItems = new ArrayList<>();
    static ArrayList<Double> cartPrices = new ArrayList<>();
    static ArrayList<Integer> cartQuantities = new ArrayList<>();
    
    // قائمة الأطباق والأسعار
    static String[] menuItems = {"كبسة دجاج", "مندي لحم", "جريش", "مرقوق", "حنيذ", "مظبي"};
    static double[] menuPrices = {30.0, 45.0, 25.0, 28.0, 50.0, 40.0};
    
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        
        System.out.println("🛒 نظام سلة طلبات المطعم");
        System.out.println("========================");
        
        boolean running = true;
        
        while (running) {
            showMainMenu();
            System.out.print("اختر الخيار: ");
            int choice = input.nextInt();
            
            switch (choice) {
                case 1:
                    showMenu();
                    break;
                case 2:
                    addToCart(input);
                    break;
                case 3:
                    viewCart();
                    break;
                case 4:
                    removeFromCart(input);
                    break;
                case 5:
                    checkout();
                    break;
                case 6:
                    running = false;
                    System.out.println("شكراً لاستخدامك نظام المطعم! 👋");
                    break;
                default:
                    System.out.println("❌ خيار غير صحيح!");
            }
        }
        
        input.close();
    }
    
    // عرض القائمة الرئيسية
    public static void showMainMenu() {
        System.out.println("\n📋 القائمة الرئيسية:");
        System.out.println("1. 👀 عرض قائمة الطعام");
        System.out.println("2. ➕ إضافة طبق للسلة");
        System.out.println("3. 🛒 عرض السلة");
        System.out.println("4. 🗑️ حذف طبق من السلة");
        System.out.println("5. 💳 إتمام الطلب");
        System.out.println("6. ❌ خروج");
    }
    
    // عرض قائمة الطعام
    public static void showMenu() {
        System.out.println("\n🍽️ قائمة الطعام:");
        System.out.println("==================");
        for (int i = 0; i < menuItems.length; i++) {
            System.out.println((i + 1) + ". " + menuItems[i] + " - " + menuPrices[i] + " ريال");
        }
    }
    
    // إضافة طبق للسلة
    public static void addToCart(Scanner input) {
        showMenu();
        System.out.print("\nاختر رقم الطبق: ");
        int itemChoice = input.nextInt();
        
        if (itemChoice < 1 || itemChoice > menuItems.length) {
            System.out.println("❌ رقم الطبق غير صحيح!");
            return;
        }
        
        System.out.print("الكمية: ");
        int quantity = input.nextInt();
        
        if (quantity < 1) {
            System.out.println("❌ الكمية يجب أن تكون 1 أو أكثر!");
            return;
        }
        
        String itemName = menuItems[itemChoice - 1];
        double itemPrice = menuPrices[itemChoice - 1];
        
        // نتحقق إذا الطبق موجود مسبقاً في السلة
        int existingIndex = -1;
        for (int i = 0; i < cartItems.size(); i++) {
            if (cartItems.get(i).equals(itemName)) {
                existingIndex = i;
                break;
            }
        }
        
        if (existingIndex != -1) {
            // إذا موجود نزيد الكمية فقط
            int newQuantity = cartQuantities.get(existingIndex) + quantity;
            cartQuantities.set(existingIndex, newQuantity);
            System.out.println("✅ تم تحديث الكمية لـ " + itemName + " إلى " + newQuantity);
        } else {
            // إذا جديد نضيفه
            cartItems.add(itemName);
            cartPrices.add(itemPrice);
            cartQuantities.add(quantity);
            System.out.println("✅ تم إضافة " + quantity + " × " + itemName + " للسلة");
        }
    }
    
    // عرض محتويات السلة
    public static void viewCart() {
        if (cartItems.isEmpty()) {
            System.out.println("\n🛒 السلة فارغة!");
            return;
        }
        
        System.out.println("\n🛒 محتويات سلة التسوق:");
        System.out.println("======================");
        
        double total = 0;
        for (int i = 0; i < cartItems.size(); i++) {
            String item = cartItems.get(i);
            double price = cartPrices.get(i);
            int quantity = cartQuantities.get(i);
            double itemTotal = price * quantity;
            
            System.out.println((i + 1) + ". " + item + " - " + price + " ريال × " + quantity + " = " + itemTotal + " ريال");
            total += itemTotal;
        }
        
        System.out.println("----------------------");
        System.out.println("💰 المجموع الكلي: " + total + " ريال");
        
        // حساب الخصم إذا المجموع أكثر من 100
        if (total > 100) {
            double discount = total * 0.10;
            double finalTotal = total - discount;
            System.out.println("🎁 خصم 10%: -" + discount + " ريال");
            System.out.println("💵 المبلغ بعد الخصم: " + finalTotal + " ريال");
        }
    }
    
    // حذف طبق من السلة
    public static void removeFromCart(Scanner input) {
        if (cartItems.isEmpty()) {
            System.out.println("\n🛒 السلة فارغة!");
            return;
        }
        
        viewCart();
        System.out.print("\nاختر رقم الطلب لحذفه: ");
        int itemIndex = input.nextInt() - 1;
        
        if (itemIndex < 0 || itemIndex >= cartItems.size()) {
            System.out.println("❌ رقم غير صحيح!");
            return;
        }
        
        String removedItem = cartItems.get(itemIndex);
        cartItems.remove(itemIndex);
        cartPrices.remove(itemIndex);
        cartQuantities.remove(itemIndex);
        
        System.out.println("✅ تم حذف " + removedItem + " من السلة");
    }
    
    // إتمام الطلب
    public static void checkout() {
        if (cartItems.isEmpty()) {
            System.out.println("\n🛒 السلة فارغة! أضف أطباق قبل إتمام الطلب");
            return;
        }
        
        System.out.println("\n💳 إتمام الطلب");
        System.out.println("==============");
        
        viewCart(); // نعرض السلة مرة أخرى
        
        Scanner input = new Scanner(System.in);
        System.out.print("\nهل تريد تطبيق رمز خصم؟ (نعم/لا): ");
        String discountChoice = input.next();
        
        double total = calculateTotal();
        double finalTotal = total;
        
        if (discountChoice.equalsIgnoreCase("نعم")) {
            System.out.print("أدخل رمز الخصم: ");
            String discountCode = input.next();
            
            if (discountCode.equalsIgnoreCase("KABSA20")) {
                double discount = total * 0.20;
                finalTotal = total - discount;
                System.out.println("🎉 تم تطبيق خصم 20%! وفرت: " + discount + " ريال");
            } else {
                System.out.println("❌ رمز الخصم غير صحيح!");
            }
        }
        
        System.out.println("\n📦 تفاصيل الطلب النهائية:");
        System.out.println("المجموع: " + total + " ريال");
        System.out.println("المبلغ النهائي: " + finalTotal + " ريال");
        System.out.println("🚚 رقم التتبع: ORD-" + System.currentTimeMillis());
        System.out.println("✅ تم إتمام الطلب بنجاح! شكراً لطلبك 🎉");
        
        // نفضي السلة بعد الطلب
        cartItems.clear();
        cartPrices.clear();
        cartQuantities.clear();
    }
    
    // حساب المجموع الكلي
    public static double calculateTotal() {
        double total = 0;
        for (int i = 0; i < cartItems.size(); i++) {
            total += cartPrices.get(i) * cartQuantities.get(i);
        }
        return total;
    }
}