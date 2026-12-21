#include <stdio.h>
#include <string.h>

int main(void){
    const char exit[16] = ".exit";
    char buf[128];
    do{
        printf("db > ");
        fgets(buf, sizeof buf, stdin);
        printf("%d", strcmp(exit, buf));

        // TODO: Find a way to remove the hidden character

        if(strcmp(exit, buf) == 0) return 0;
        else printf("unrecognized command: %s", buf);
    }while(1);
};